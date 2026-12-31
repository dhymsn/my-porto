import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { db, executeWithRetry } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";
import { buildReplyEmailTemplate } from "@/lib/emailTemplate";
import type { RowDataPacket } from "mysql2/promise";

export const runtime = "nodejs";

interface ContactRecord extends RowDataPacket {
  id: number;
  name: string;
  email: string;
  subject: string;
  status: "unread" | "read";
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function normalizeFromHeader(rawFrom: string, fallbackEmail: string): string {
  const cleaned = rawFrom.trim().replace(/^"+|"+$/g, "");
  const match = cleaned.match(/^(.*?)<([^>\s@]+@[^>\s@]+\.[^>\s@]+)>$/);

  if (match) {
    const displayName = sanitizeHeaderValue(match[1].replace(/^"+|"+$/g, ""));
    const address = sanitizeHeaderValue(match[2]);
    return displayName ? `"${displayName}" <${address}>` : address;
  }

  if (isValidEmail(cleaned)) {
    return cleaned;
  }

  return fallbackEmail;
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await context.params;
    const contactId = Number(id);
    if (!Number.isInteger(contactId) || contactId <= 0) {
      return NextResponse.json({ error: "ID tidak valid." }, { status: 400 });
    }

    const body = await req.json().catch(() => null);
    const subject = sanitizeHeaderValue(String(body?.subject ?? ""));
    const message = String(body?.message ?? "").trim();

    if (!subject || !message) {
      return NextResponse.json(
        { error: "Subjek dan isi balasan wajib diisi." },
        { status: 400 }
      );
    }

    const [rows] = await executeWithRetry(() =>
      db.execute<ContactRecord[]>(
        "SELECT id, name, email, subject, status FROM contacts WHERE id = ? LIMIT 1",
        [contactId]
      )
    );
    const contact = rows[0];
    if (!contact) {
      return NextResponse.json(
        { error: "Pesan tidak ditemukan." },
        { status: 404 }
      );
    }

    const recipientEmail = sanitizeHeaderValue(contact.email);
    if (!isValidEmail(recipientEmail)) {
      return NextResponse.json(
        { error: "Alamat email penerima tidak valid." },
        { status: 400 }
      );
    }

    const smtpHost = process.env.SMTP_HOST?.trim();
    const smtpPort = Number(process.env.SMTP_PORT || 587);
    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPass = process.env.SMTP_PASS;
    const smtpFrom = normalizeFromHeader(
      process.env.SMTP_FROM || smtpUser || "",
      smtpUser || ""
    );

    if (!smtpHost || !smtpUser || !smtpPass || !smtpFrom) {
      return NextResponse.json(
        { error: "Konfigurasi SMTP belum lengkap di environment." },
        { status: 500 }
      );
    }

    if (!Number.isFinite(smtpPort) || smtpPort <= 0) {
      return NextResponse.json(
        { error: "SMTP_PORT tidak valid." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
      connectionTimeout: 15000,
      greetingTimeout: 15000,
      socketTimeout: 20000,
    });

    const { text, html } = buildReplyEmailTemplate({
      recipientName: contact.name,
      contactId: contact.id,
      originalSubject: contact.subject,
      replySubject: subject,
      message,
    });

    try {
      await transporter.sendMail({
        from: smtpFrom,
        to: recipientEmail,
        replyTo:
          session.email && isValidEmail(sanitizeHeaderValue(session.email))
            ? sanitizeHeaderValue(session.email)
            : smtpFrom,
        subject,
        text,
        html,
      });
    } catch (err) {
      console.error("SMTP sendMail error:", err);
      const detail =
        err instanceof Error ? err.message : "Gagal mengirim balasan email.";
      return NextResponse.json(
        { error: `Gagal mengirim email: ${detail}` },
        { status: 502 }
      );
    }

    if (contact.status === "unread") {
      await executeWithRetry(() =>
        db.execute("UPDATE contacts SET status = 'read' WHERE id = ?", [
          contactId,
        ])
      );
    }

    const actorEmail = sanitizeHeaderValue(session.email || "admin");
    await executeWithRetry(() =>
      db.execute(
        `INSERT INTO activity_logs (actor_email, action, target_type, target_id, details)
         VALUES (?, 'REPLY_CONTACT', 'contact', ?, ?)`,
        [
          actorEmail,
          String(contactId),
          `Membalas email ke ${recipientEmail} (${subject})`,
        ]
      )
    );

    return NextResponse.json({ ok: true, to: recipientEmail });
  } catch (err) {
    console.error("POST /api/admin/contacts/[id]/reply error:", err);
    return NextResponse.json(
      { error: "Terjadi kesalahan pada server." },
      { status: 500 }
    );
  }
}