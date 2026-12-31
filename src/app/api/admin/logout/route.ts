import { NextResponse, type NextRequest } from "next/server";
import {
  getAdminSession,
  getClientIp,
  SESSION_COOKIE_NAME,
} from "@/lib/auth";
import { writeActivityLog } from "@/lib/db";

export async function POST(req: NextRequest) {
  const session = await getAdminSession(req);
  const ip = getClientIp(req);

  if (session) {
    await writeActivityLog({
      actorEmail: session.email,
      action: "ADMIN_LOGOUT",
      targetType: "auth",
      details: "Logout dari panel admin",
      ipAddress: ip,
    });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });

  return res;
}