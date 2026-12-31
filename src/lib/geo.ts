// src/lib/geo.ts
import type { NextRequest } from "next/server";

export function getClientIp(req: NextRequest): string | null {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || null;
  return req.headers.get("x-real-ip");
}

export function getCountryFromRequest(req: NextRequest): string | null {
  const raw =
    req.headers.get("x-vercel-ip-country") ||
    req.headers.get("cf-ipcountry") ||
    req.headers.get("x-country-code") ||
    req.headers.get("x-geo-country");

  if (!raw) return null;
  const normalized = raw.trim().toUpperCase();
  if (!normalized || normalized === "XX" || normalized === "T1") return null;
  return normalized;
}