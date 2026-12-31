// src/lib/geo.ts
import type { NextRequest } from "next/server";

export interface GeoInfo {
  country: string | null;
  continent: string | null;
}

const CONTINENT_CODE_MAP: Record<string, string> = {
  AF: "Africa",
  AN: "Antarctica",
  AS: "Asia",
  EU: "Europe",
  NA: "North America",
  OC: "Oceania",
  SA: "South America",
};

function isPrivateOrLocalIp(ip: string): boolean {
  const clean = ip.trim().toLowerCase();
  return (
    !clean ||
    clean === "::1" ||
    clean === "127.0.0.1" ||
    clean.startsWith("10.") ||
    clean.startsWith("192.168.") ||
    /^172\.(1[6-9]|2\d|3[0-1])\./.test(clean) ||
    clean.startsWith("fc") ||
    clean.startsWith("fd") ||
    clean.startsWith("fe80:")
  );
}

function parseNetlifyGeoHeader(req: NextRequest): GeoInfo {
  const rawGeo = req.headers.get("x-nf-geo");
  if (!rawGeo) return { country: null, continent: null };

  try {
    const decoded = rawGeo.trim().startsWith("{")
      ? rawGeo.trim()
      : Buffer.from(rawGeo.trim(), "base64").toString("utf8");
    const parsed = JSON.parse(decoded) as {
      country?: { code?: string; name?: string };
      continent?: { code?: string; name?: string };
    };

    const countryCode = parsed.country?.code?.trim().toUpperCase() || null;
    const countryName = parsed.country?.name?.trim() || null;
    const continentCode = parsed.continent?.code?.trim().toUpperCase() || null;
    const continentName = parsed.continent?.name?.trim() || null;

    const country =
      countryCode && countryCode !== "XX" && countryCode !== "T1"
        ? countryCode
        : countryName;
    const continent =
      continentName ||
      (continentCode ? CONTINENT_CODE_MAP[continentCode] ?? null : null);

    return { country, continent };
  } catch {
    return { country: null, continent: null };
  }
}

export function getClientIp(req: NextRequest): string | null {
  const nfIp = req.headers.get("x-nf-client-connection-ip");
  if (nfIp?.trim()) return nfIp.trim();

  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || null;

  return req.headers.get("x-real-ip");
}

export async function getGeoFromRequest(req: NextRequest): Promise<GeoInfo> {
  const nfGeo = parseNetlifyGeoHeader(req);

  const headerCountry =
    nfGeo.country ||
    req.headers.get("x-vercel-ip-country") ||
    req.headers.get("cf-ipcountry") ||
    req.headers.get("x-country-code") ||
    req.headers.get("x-geo-country") ||
    req.headers.get("x-country");

  const normalizedHeaderCountry = headerCountry?.trim().toUpperCase() || null;
  const validHeaderCountry =
    normalizedHeaderCountry &&
    normalizedHeaderCountry !== "XX" &&
    normalizedHeaderCountry !== "T1"
      ? normalizedHeaderCountry
      : null;

  if (validHeaderCountry || nfGeo.continent) {
    return {
      country: validHeaderCountry,
      continent: nfGeo.continent,
    };
  }

  const ip = getClientIp(req);
  if (!ip || isPrivateOrLocalIp(ip)) {
    return { country: null, continent: null };
  }

  try {
    const res = await fetch(`https://ipapi.co/${encodeURIComponent(ip)}/json/`, {
      signal: AbortSignal.timeout(2500),
      cache: "no-store",
    });
    if (!res.ok) return { country: null, continent: null };

    const data = (await res.json()) as {
      country_name?: string;
      country_code?: string;
      continent_code?: string;
      error?: boolean;
    };
    if (data.error) return { country: null, continent: null };

    const country =
      data.country_name?.trim() || data.country_code?.trim().toUpperCase() || null;
    const continent = data.continent_code
      ? CONTINENT_CODE_MAP[data.continent_code.toUpperCase()] ?? null
      : null;

    return { country, continent };
  } catch {
    return { country: null, continent: null };
  }
}

export async function getCountryFromRequest(
  req: NextRequest
): Promise<string | null> {
  const geo = await getGeoFromRequest(req);
  return geo.country;
}