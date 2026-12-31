// src/app/api/admin/contacts/[id]/route.ts
import { NextResponse, type NextRequest } from "next/server";
import type { ResultSetHeader } from "mysql2/promise";
import { getAdminSession, getClientIp } from "@/lib/auth";
import { getCountryFromRequest } from "@/lib/geo";
import { db, writeActivityLog } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession(req);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const contactId = Number(id);
  if (!Number.isInteger(contactId) || contactId <= 0) {
    return NextResponse.json({ error: "ID tidak valid." }, { status: 400 });
  }

  try {
    const [rows] = await db.execute(
      `SELECT id, inquiry_type, name, email, company, subject, budget, timeline, message, status, created_at, read_at
       FROM contacts
       WHERE id = ?
       LIMIT 1`,
      [contactId]
    );
    const list = rows as Array<{ id: number }>;
    if (!list.length) {
      return NextResponse.json(
        { error: "Pesan kontak tidak ditemukan." },
        { status: 404 }
      );
    }
    return NextResponse.json({ contact: list[0] });
  } catch (err) {
    console.error("GET /api/admin/contacts/[id] error:", err);
    return NextResponse.json(
      { error: "Gagal mengambil detail pesan." },
      { status: 500 }
    );
  }
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession(req);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const contactId = Number(id);
  if (!Number.isInteger(contactId) || contactId <= 0) {
    return NextResponse.json({ error: "ID tidak valid." }, { status: 400 });
  }

  let body: { status?: unknown };
  try {
    body = (await req.json()) as { status?: unknown };
  } catch {
    return NextResponse.json(
      { error: "Format JSON tidak valid." },
      { status: 400 }
    );
  }

  if (body.status !== "read" && body.status !== "unread") {
    return NextResponse.json(
      { error: "Status harus 'read' atau 'unread'." },
      { status: 400 }
    );
  }

  const status = body.status;

  try {
    const [result] = await db.execute<ResultSetHeader>(
      `UPDATE contacts
       SET status = ?, read_at = CASE WHEN ? = 'read' THEN NOW() ELSE NULL END
       WHERE id = ?`,
      [status, status, contactId]
    );

    if (result.affectedRows === 0) {
      return NextResponse.json(
        { error: "Pesan kontak tidak ditemukan." },
        { status: 404 }
      );
    }

    try {
      const country = (await getCountryFromRequest(req)) ?? "Unknown";
      await writeActivityLog({
        actorEmail: session.email,
        action: "CONTACT_STATUS_UPDATED",
        targetType: "contact",
        targetId: contactId,
        details: `Status diubah menjadi ${status}`,
        ipAddress: getClientIp(req),
        country,
      });
    } catch (logErr) {
      console.error("Activity log failed (PATCH):", logErr);
    }

    return NextResponse.json({ ok: true, id: contactId, status });
  } catch (err) {
    console.error("PATCH /api/admin/contacts/[id] error:", err);
    return NextResponse.json(
      { error: "Gagal mengubah status pesan." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession(req);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const contactId = Number(id);
  if (!Number.isInteger(contactId) || contactId <= 0) {
    return NextResponse.json({ error: "ID tidak valid." }, { status: 400 });
  }

  try {
    const [result] = await db.execute<ResultSetHeader>(
      "DELETE FROM contacts WHERE id = ?",
      [contactId]
    );

    if (result.affectedRows === 0) {
      return NextResponse.json(
        { error: "Pesan kontak tidak ditemukan." },
        { status: 404 }
      );
    }

    try {
      const country = (await getCountryFromRequest(req)) ?? "Unknown";
      await writeActivityLog({
        actorEmail: session.email,
        action: "CONTACT_DELETED",
        targetType: "contact",
        targetId: contactId,
        details: `Menghapus pesan kontak #${contactId}`,
        ipAddress: getClientIp(req),
        country,
      });
    } catch (logErr) {
      console.error("Activity log failed (DELETE):", logErr);
    }

    return NextResponse.json({ ok: true, id: contactId });
  } catch (err) {
    console.error("DELETE /api/admin/contacts/[id] error:", err);
    return NextResponse.json(
      { error: "Gagal menghapus pesan." },
      { status: 500 }
    );
  }
}