// src/app/api/admin/overview/route.ts
import { NextResponse } from "next/server";
import { db, executeWithRetry } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";
import type { RowDataPacket } from "mysql2/promise";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [[statsRow]] = await executeWithRetry(() =>
    db.execute<RowDataPacket[]>(
      `SELECT
         COUNT(*) AS totalContacts,
         SUM(CASE WHEN status = 'unread' THEN 1 ELSE 0 END) AS unreadContacts
       FROM contacts
       WHERE inquiry_type IN ('consulting', 'general')`
    )
  );

  const [recentLogs] = await executeWithRetry(() =>
    db.execute<RowDataPacket[]>(
      `SELECT l.id, l.actor_email, l.action, l.target_type, l.target_id, l.details, l.continents, l.country, l.created_at
       FROM activity_logs l
       WHERE EXISTS (
         SELECT 1
         FROM contacts c
         WHERE c.inquiry_type IN ('consulting', 'general')
           AND (
             (l.target_type = 'contact' AND CAST(c.id AS CHAR) = l.target_id)
             OR LOWER(c.email) = LOWER(l.actor_email)
           )
       )
       ORDER BY l.created_at DESC, l.id DESC
       LIMIT 10`
    )
  );

  return NextResponse.json({
    stats: {
      totalContacts: Number(statsRow?.totalContacts ?? 0),
      unreadContacts: Number(statsRow?.unreadContacts ?? 0),
    },
    recentLogs,
  });
}