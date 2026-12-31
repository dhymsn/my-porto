// src/lib/auth.ts
import crypto from "crypto";
import { cookies } from "next/headers";
import type { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import type { RowDataPacket } from "mysql2/promise";
import { db } from "@/lib/db";
import { SESSION_COOKIE_NAME, SESSION_TTL_SECONDS, type AdminSessionPayload } from "@/lib/session-token";

export { SESSION_COOKIE_NAME, type AdminSessionPayload };

interface AdminUserRow extends RowDataPacket {
  id: number;
  email: string;
  password_hash: string;
  role: string;
}

function getSessionSecret(): string {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error("SESSION_SECRET belum dikonfigurasi dengan aman.");
  }
  return secret;
}

function base64UrlEncode(input: string | Buffer): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

function base64UrlDecode(input: string): string {
  const padded = input.replace(/-/g, "+").replace(/_/g, "/");
  const padLength = (4 - (padded.length % 4)) % 4;
  return Buffer.from(padded + "=".repeat(padLength), "base64").toString("utf8");
}

export function signSessionToken(email: string): string {
  const payload: AdminSessionPayload = {
    email: email.toLowerCase().trim(),
    role: "admin",
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const encodedPayload = base64UrlEncode(JSON.stringify(payload));
  const signature = crypto
    .createHmac("sha256", getSessionSecret())
    .update(encodedPayload)
    .digest("base64url");

  return `${encodedPayload}.${signature}`;
}

export function verifySessionToken(token?: string | null): AdminSessionPayload | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [encodedPayload, signature] = parts;
  const expectedSig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(encodedPayload)
    .digest("base64url");

  const sigBuf = Buffer.from(signature);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return null;

  try {
    const parsed = JSON.parse(base64UrlDecode(encodedPayload)) as AdminSessionPayload;
    if (parsed.role !== "admin" || !parsed.email || !parsed.exp) return null;
    if (parsed.exp < Math.floor(Date.now() / 1000)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function getAdminSession(req?: NextRequest): Promise<AdminSessionPayload | null> {
  if (req) {
    const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
    return verifySessionToken(token);
  }
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export function getClientIp(req: NextRequest): string | null {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || null;
  return req.headers.get("x-real-ip");
}

export async function verifyAdminCredentials(email: string, password: string) {
  const normalizedEmail = email.toLowerCase().trim();

  // 1. Cek di tabel users (bcrypt)
  const [rows] = await db.execute<AdminUserRow[]>(
    "SELECT id, email, password_hash, role FROM users WHERE email = ? LIMIT 1",
    [normalizedEmail]
  );

  const user = rows[0];
  if (user) {
    const ok = await bcrypt.compare(password, user.password_hash);
    if (ok) return { email: user.email, role: "admin" as const };
    return null;
  }

  // 2. Fallback sinkronisasi kredensial dari .env.local (tanpa plain text di source code)
  const envEmail = process.env.ADMIN_EMAIL?.toLowerCase().trim();
  const envHash = process.env.ADMIN_PASSWORD_HASH;
  if (envEmail && envHash && normalizedEmail === envEmail) {
    const ok = await bcrypt.compare(password, envHash);
    if (ok) {
      await db.execute(
        `INSERT INTO users (email, password_hash, role)
         VALUES (?, ?, 'admin')
         ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash)`,
        [envEmail, envHash]
      );
      return { email: envEmail, role: "admin" as const };
    }
  }

  return null;
}

export function sessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  };
}