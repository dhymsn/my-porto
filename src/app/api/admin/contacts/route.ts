import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";
import type { RowDataPacket } from "mysql2/promise";

const ALLOWED_SORT: Record<string, string> = {
  id: "id",
  created_at: "created_at",
  name: "name",
  email: "email",
  subject: "subject",
  status: "status",
};

export async function GET(req: NextRequest) {
  try {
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
    const statusParam = searchParams.get("status");
    const status =
      statusParam === "unread" || statusParam === "read" ? statusParam : "all";
    const sortBy = ALLOWED_SORT[searchParams.get("sortBy") || ""] || "created_at";
    const sortDir =
      (searchParams.get("sortDir") || "desc").toLowerCase() === "asc"
        ? "ASC"
        : "DESC";
    const offset = (page - 1) * pageSize;

    const whereParts: string[] = ["inquiry_type IN ('consulting', 'general')"];
    const params: (string | number)[] = [];

    if (status !== "all") {
      whereParts.push("status = ?");
      params.push(status);
    }

    if (search) {
      whereParts.push(
        "(CAST(id AS CHAR) LIKE ? OR name LIKE ? OR email LIKE ? OR COALESCE(company, '') LIKE ? OR subject LIKE ? OR inquiry_type LIKE ? OR message LIKE ? OR status LIKE ?)"
      );
      const like = `%${search}%`;
      params.push(like, like, like, like, like, like, like, like);
    }

    const whereSql = `WHERE ${whereParts.join(" AND ")}`;

    const [countRows] = await db.execute<RowDataPacket[]>(
      `SELECT COUNT(*) AS total FROM contacts ${whereSql}`,
      params
    );
    const total = Number(countRows[0]?.total ?? 0);

    const [rows] = await db.execute<RowDataPacket[]>(
      `SELECT id, inquiry_type, name, email, company, subject, budget, timeline, message, status, created_at
       FROM contacts
       ${whereSql}
       ORDER BY ${sortBy} ${sortDir}, id DESC
       LIMIT ${pageSize} OFFSET ${offset}`,
      params
    );

    return NextResponse.json({
      contacts: rows,
      pagination: {
        page,
        pageSize,
        total,
        totalPages: Math.max(1, Math.ceil(total / pageSize)),
      },
    });
  } catch (err) {
    console.error("GET /api/admin/contacts error:", err);
    return NextResponse.json(
      { error: "Gagal memuat data contacts." },
      { status: 500 }
    );
  }
}