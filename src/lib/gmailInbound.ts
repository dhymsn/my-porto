// src/lib/gmailInbound.ts
import { db, executeWithRetry, writeActivityLog } from "@/lib/db";
import type { RowDataPacket } from "mysql2/promise";

interface ExistingContactRow extends RowDataPacket {
  id: number;
}

interface ParentContactRow extends RowDataPacket {
  id: number;
  name: string;
  subject: string;
  inquiry_type: "consulting" | "general";
}

interface GmailMessageListItem {
  id: string;
  threadId: string;
}

interface GmailHeader {
  name?: string;
  value?: string;
}

interface GmailPartBody {
  data?: string;
}

interface GmailPart {
  mimeType?: string;
  body?: GmailPartBody;
  parts?: GmailPart[];
}

interface GmailMessageDetail {
  id: string;
  threadId: string;
  snippet?: string;
  payload?: {
    headers?: GmailHeader[];
    body?: GmailPartBody;
    parts?: GmailPart[];
  };
}

function decodeBase64Url(input: string): string {
  const normalized = input.replace(/-/g, "+").replace(/_/g, "/");
  return Buffer.from(normalized, "base64").toString("utf8");
}

function stripHtml(html: string): string {
  return html
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractTextBody(payload?: GmailMessageDetail["payload"]): string {
  if (!payload) return "";

  const walk = (part?: GmailPart): { plain?: string; html?: string } => {
    if (!part) return {};
    if (part.mimeType === "text/plain" && part.body?.data) {
      return { plain: decodeBase64Url(part.body.data) };
    }
    if (part.mimeType === "text/html" && part.body?.data) {
      return { html: decodeBase64Url(part.body.data) };
    }
    let plain = "";
    let html = "";
    for (const child of part.parts ?? []) {
      const res = walk(child);
      if (res.plain) plain += `${res.plain}\n`;
      if (res.html) html += `${res.html}\n`;
    }
    return { plain: plain.trim() || undefined, html: html.trim() || undefined };
  };

  if (payload.body?.data) {
    return decodeBase64Url(payload.body.data).trim();
  }

  const extracted = walk({
    mimeType: "multipart/alternative",
    parts: payload.parts,
  });
  return (extracted.plain || (extracted.html ? stripHtml(extracted.html) : "")).trim();
}

function parseFromHeader(rawFrom: string): { name: string; email: string } {
  const match = rawFrom.match(/^(.*?)<([^>\s@]+@[^>\s@]+\.[^>\s@]+)>$/);
  const email = (match ? match[2] : rawFrom).trim().toLowerCase();
  const cleanName = match
    ? match[1].replace(/^"+|"+$/g, "").trim()
    : email.split("@")[0] || "Visitor";
  return { name: cleanName || email, email };
}

async function getAccessToken(): Promise<string> {
  const clientId = process.env.GMAIL_CLIENT_ID?.trim();
  const clientSecret = process.env.GMAIL_CLIENT_SECRET?.trim();
  const refreshToken = process.env.GMAIL_REFRESH_TOKEN?.trim();

  if (!clientId || !clientSecret || !refreshToken) {
    throw new Error("Konfigurasi Gmail OAuth2 di environment belum lengkap.");
  }

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      refresh_token: refreshToken,
      grant_type: "refresh_token",
    }),
    cache: "no-store",
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.access_token) {
    throw new Error(
      `Gagal refresh access token Gmail: ${data.error_description || data.error || res.status}`
    );
  }

  return String(data.access_token);
}

export async function syncGmailRepliesToContacts(maxResults = 15) {
  const userId = process.env.GMAIL_SYNC_USER?.trim() || "me";
  const ownEmail = (process.env.SMTP_USER || "dyngaleriinovation@gmail.com")
    .trim()
    .toLowerCase();

  const accessToken = await getAccessToken();

  // Fokus ke pesan yang tampak seperti balasan / di inbox 7 hari terakhir
  const query = encodeURIComponent(
    `in:inbox -from:${ownEmail} newer_than:7d (subject:re: OR in-reply-to:*)`
  );
  const listUrl = `https://gmail.googleapis.com/gmail/v1/users/${encodeURIComponent(
    userId
  )}/messages?maxResults=${maxResults}&q=${query}`;

  const listRes = await fetch(listUrl, {
    headers: { Authorization: `Bearer ${accessToken}` },
    cache: "no-store",
  });

  if (!listRes.ok) {
    const errText = await listRes.text();
    throw new Error(`Gmail messages.list gagal: ${errText}`);
  }

  const listData = (await listRes.json()) as {
    messages?: GmailMessageListItem[];
  };
  const messages = listData.messages ?? [];

  let imported = 0;

  for (const item of messages) {
    const [existing] = await executeWithRetry(() =>
      db.execute<ExistingContactRow[]>(
        "SELECT id FROM contacts WHERE gmail_message_id = ? LIMIT 1",
        [item.id]
      )
    );
    if (existing.length > 0) continue;

    const detailUrl = `https://gmail.googleapis.com/gmail/v1/users/${encodeURIComponent(
      userId
    )}/messages/${encodeURIComponent(item.id)}?format=full`;

    const detailRes = await fetch(detailUrl, {
      headers: { Authorization: `Bearer ${accessToken}` },
      cache: "no-store",
    });
    if (!detailRes.ok) continue;

    const detail = (await detailRes.json()) as GmailMessageDetail;
    const headers = detail.payload?.headers ?? [];
    const getHeader = (name: string) =>
      headers.find((h) => h.name?.toLowerCase() === name.toLowerCase())?.value ??
      "";

    const fromRaw = getHeader("From");
    const subjectRaw = getHeader("Subject") || "Email Reply";
    const inReplyTo = getHeader("In-Reply-To").trim();
    const references = getHeader("References").trim();
    const { name: senderName, email: senderEmail } = parseFromHeader(fromRaw);

    if (!senderEmail || senderEmail === ownEmail) continue;

    const bodyText =
      extractTextBody(detail.payload) || (detail.snippet ?? "").trim();
    if (!bodyText) continue;

    // Cocokkan ke inquiry terakhir dari email pengirim yang sama
    const [parents] = await executeWithRetry(() =>
      db.execute<ParentContactRow[]>(
        "SELECT id, name, subject, inquiry_type FROM contacts WHERE email = ? ORDER BY id DESC LIMIT 1",
        [senderEmail]
      )
    );
    const parent = parents[0];

    const isReplySignal =
      Boolean(inReplyTo) ||
      Boolean(references) ||
      /^re\s*:/i.test(subjectRaw.trim());

    // Hanya import jika memang balasan ke kontak yang sudah ada
    if (!parent || !isReplySignal) continue;

    const inquiryType = parent.inquiry_type;
    const finalSubject = subjectRaw.toLowerCase().startsWith("re:")
      ? subjectRaw
      : `Re: #${parent.id} ${subjectRaw}`;

    const [insertRes] = await executeWithRetry(() =>
      db.execute(
        `INSERT INTO contacts
          (inquiry_type, name, email, company, subject, budget, timeline, message, status, gmail_message_id)
         VALUES (?, ?, ?, NULL, ?, NULL, NULL, ?, 'unread', ?)`,
        [
          inquiryType,
          parent.name || senderName,
          senderEmail,
          finalSubject,
          bodyText.slice(0, 10000),
          item.id,
        ]
      )
    );

    const insertedId =
      typeof insertRes === "object" && insertRes !== null && "insertId" in insertRes
        ? Number((insertRes as { insertId?: number }).insertId)
        : null;

    await writeActivityLog({
      actorEmail: senderEmail,
      action: "GMAIL_INBOUND_REPLY",
      targetType: "contact",
      targetId: insertedId ?? parent.id,
      details: `Balasan email masuk dari ${senderEmail} untuk pesan #${parent.id} (${finalSubject})`,
    });

    imported += 1;
  }

  return { checked: messages.length, imported };
}