import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";
import type { RowDataPacket } from "mysql2/promise";

const ALLOWED_SORT: Record<string, string> = {
  id: "id",
  created_at: "created_at",
  actor_email: "actor_email",
  action: "action",
  details: "details",
};

export async function GET(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const page = Math.max(1, Number(searchParams.get("page") || 1) || 1);
  const pageSize = Math.min(
    100,
    Math.max(1, Number(searchParams.get("pageSize") || 10) || 10)
  );
  const search = (searchParams.get("search") || "").trim();
  const sortBy = ALLOWED_SORT[searchParams.get("sortBy") || ""] || "created_at";
  const sortDir =
    (searchParams.get("sortDir") || "desc").toLowerCase() === "asc"
      ? "ASC"
      : "DESC";
  const offset = (page - 1) * pageSize;

  const whereParts: string[] = [
    "action != 'ADMIN_LOGIN'",
    "action != 'ADMIN_LOGOUT'",
  ];
  const params: (string | number)[] = [];

  if (search) {
    whereParts.push(
      "(CAST(id AS CHAR) LIKE ? OR actor_email LIKE ? OR action LIKE ? OR COALESCE(details, '') LIKE ? OR COALESCE(continents, '') LIKE ? OR COALESCE(country, '') LIKE ?)"
    );
    const like = `%${search}%`;
    params.push(like, like, like, like, like, like);
  }

  const whereSql = `WHERE ${whereParts.join(" AND ")}`;

  const [countRows] = await db.execute<RowDataPacket[]>(
    `SELECT COUNT(*) AS total FROM activity_logs ${whereSql}`,
    params
  );
  const total = Number(countRows[0]?.total ?? 0);

  const [rows] = await db.execute<RowDataPacket[]>(
    `SELECT id, actor_email, action, target_type, target_id, details, continents, country, created_at
     FROM activity_logs
     ${whereSql}
     ORDER BY ${sortBy} ${sortDir}, id DESC
     LIMIT ${pageSize} OFFSET ${offset}`,
    params
  );

  return NextResponse.json({
    logs: rows,
    pagination: {
      page,
      pageSize,
      total,
      totalPages: Math.max(1, Math.ceil(total / pageSize)),
    },
  });
}