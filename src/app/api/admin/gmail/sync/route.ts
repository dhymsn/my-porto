// src/app/api/admin/gmail/sync/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { syncGmailRepliesToContacts } from "@/lib/gmailInbound";

export const runtime = "nodejs";

async function handleSync(req: NextRequest) {
  try {
    const session = await getAdminSession();
    const cronSecret = process.env.CRON_SECRET;
    const authHeader = req.headers.get("authorization");
    const isCron = Boolean(cronSecret && authHeader === `Bearer ${cronSecret}`);

    if (!session && !isCron) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const result = await syncGmailRepliesToContacts(15);
    return NextResponse.json({ ok: true, ...result });
  } catch (err) {
    console.error("POST /api/admin/gmail/sync error:", err);
    const detail =
      err instanceof Error ? err.message : "Gagal sinkronisasi Gmail.";
    return NextResponse.json({ error: detail }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  return handleSync(req);
}

export async function POST(req: NextRequest) {
  return handleSync(req);
}