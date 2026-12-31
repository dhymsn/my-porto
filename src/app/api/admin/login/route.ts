import { NextResponse, type NextRequest } from "next/server";
import {
  getClientIp,
  sessionCookieOptions,
  signSessionToken,
  verifyAdminCredentials,
  SESSION_COOKIE_NAME,
} from "@/lib/auth";
import { writeActivityLog } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = String(body.email ?? "").trim();
    const password = String(body.password ?? "");

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email dan password wajib diisi." },
        { status: 400 }
      );
    }

    const admin = await verifyAdminCredentials(email, password);
    const ip = getClientIp(req);

    if (!admin) {
      await writeActivityLog({
        actorEmail: email.toLowerCase(),
        action: "ADMIN_LOGIN_FAILED",
        targetType: "auth",
        details: "Kredensial tidak valid",
        ipAddress: ip,
      });
      return NextResponse.json(
        { error: "Email atau password salah." },
        { status: 401 }
      );
    }

    const token = signSessionToken(admin.email);
    const res = NextResponse.json({ ok: true, email: admin.email });
    res.cookies.set(SESSION_COOKIE_NAME, token, sessionCookieOptions());

    await writeActivityLog({
      actorEmail: admin.email,
      action: "ADMIN_LOGIN",
      targetType: "auth",
      details: "Login berhasil ke panel admin",
      ipAddress: ip,
    });

    return res;
  } catch (err) {
    console.error("POST /api/admin/login error:", err);
    return NextResponse.json({ error: "Gagal memproses login." }, { status: 500 });
  }
}