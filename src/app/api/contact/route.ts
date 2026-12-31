import { NextResponse, type NextRequest } from "next/server";
import type { ResultSetHeader } from "mysql2/promise";
import { db } from "@/lib/db";
import { getClientIp } from "@/lib/auth";
import { getCountryFromRequest, getGeoFromRequest } from "@/lib/geo";

export const dynamic = "force-dynamic";

const COUNTRY_CODE_TO_NAME: Record<string, string> = {
  id: "indonesia",
  my: "malaysia",
  sg: "singapore",
  th: "thailand",
  vn: "vietnam",
  ph: "philippines",
  jp: "japan",
  kr: "south korea",
  cn: "china",
  in: "india",
  tw: "taiwan",
  hk: "hong kong",
  sa: "saudi arabia",
  ae: "united arab emirates",
  gb: "united kingdom",
  uk: "united kingdom",
  de: "germany",
  fr: "france",
  nl: "netherlands",
  es: "spain",
  it: "italy",
  se: "sweden",
  no: "norway",
  ch: "switzerland",
  pl: "poland",
  us: "united states",
  ca: "canada",
  mx: "mexico",
  br: "brazil",
  ar: "argentina",
  cl: "chile",
  co: "colombia",
  pe: "peru",
  au: "australia",
  nz: "new zealand",
  za: "south africa",
  ng: "nigeria",
  eg: "egypt",
  ke: "kenya",
  ma: "morocco",
};

function normalizeCountry(rawCountry: string | null): string | null {
  if (!rawCountry) return null;
  const trimmed = rawCountry.trim();
  if (!trimmed) return null;

  const lower = trimmed.toLowerCase();
  if (lower === "unknown" || lower === "localhost") {
    return null;
  }

  if (COUNTRY_CODE_TO_NAME[lower]) {
    return COUNTRY_CODE_TO_NAME[lower]
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  }

  return trimmed.slice(0, 100);
}

function getContinentFromCountry(country: string | null): string | null {
  if (!country) return null;
  const normalized = country.trim().toLowerCase();
  if (!normalized || normalized === "unknown" || normalized === "localhost") {
    return null;
  }

  const asia = new Set([
    "indonesia",
    "malaysia",
    "singapore",
    "thailand",
    "vietnam",
    "philippines",
    "japan",
    "south korea",
    "china",
    "india",
    "taiwan",
    "hong kong",
    "saudi arabia",
    "united arab emirates",
  ]);
  const europe = new Set([
    "united kingdom",
    "germany",
    "france",
    "netherlands",
    "spain",
    "italy",
    "sweden",
    "norway",
    "switzerland",
    "poland",
  ]);
  const northAmerica = new Set([
    "united states",
    "canada",
    "mexico",
  ]);
  const southAmerica = new Set([
    "brazil",
    "argentina",
    "chile",
    "colombia",
    "peru",
  ]);
  const oceania = new Set([
    "australia",
    "new zealand",
  ]);
  const africa = new Set([
    "south africa",
    "nigeria",
    "egypt",
    "kenya",
    "morocco",
  ]);

  if (asia.has(normalized)) return "Asia";
  if (europe.has(normalized)) return "Europe";
  if (northAmerica.has(normalized)) return "North America";
  if (southAmerica.has(normalized)) return "South America";
  if (oceania.has(normalized)) return "Oceania";
  if (africa.has(normalized)) return "Africa";
  return null;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const inquiryType =
      body.inquiry_type === "general" || body.inquiryType === "general"
        ? "general"
        : "consulting";
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim().toLowerCase();
    const company = String(body.company ?? "").trim() || null;
    const subject =
      String(body.subject ?? body.topic ?? "").trim() ||
      (inquiryType === "general" ? "General Inquiry" : "Consulting / Project");
    const budget =
      inquiryType === "general" ? null : String(body.budget ?? "").trim() || null;
    const timeline =
      inquiryType === "general"
        ? null
        : String(body.timeline ?? "").trim() || null;
    const message = String(body.message ?? "").trim();

    if (!name || name.length < 2) {
      return NextResponse.json({ error: "Nama wajib diisi." }, { status: 400 });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Email tidak valid." }, { status: 400 });
    }
    if (!message || message.length < 5) {
      return NextResponse.json(
        { error: "Pesan minimal 5 karakter." },
        { status: 400 }
      );
    }

    const ipAddress = getClientIp(req);
    const geo =
      typeof getGeoFromRequest === "function"
        ? await Promise.resolve(getGeoFromRequest(req))
        : null;
    const rawCountry =
      geo?.country ?? (await Promise.resolve(getCountryFromRequest(req)));
    const country = normalizeCountry(
      typeof rawCountry === "string" ? rawCountry : null
    );
    const continents =
      (typeof geo?.continent === "string" && geo.continent.trim()
        ? geo.continent.trim().slice(0, 100)
        : null) || getContinentFromCountry(country);

    const [result] = await db.execute<ResultSetHeader>(
      `INSERT INTO contacts
        (inquiry_type, name, email, company, subject, budget, timeline, message, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'unread')`,
      [
        inquiryType,
        name,
        email,
        company,
        subject,
        budget,
        timeline,
        message,
      ]
    );

    try {
      await db.execute(
        `INSERT INTO activity_logs
          (actor_email, action, target_type, target_id, details, continents, country, ip_address)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          email,
          "CONTACT_SUBMITTED",
          "contact",
          String(result.insertId),
          `${name} (${inquiryType}) — ${subject}`,
          continents,
          country,
          ipAddress,
        ]
      );
    } catch (logErr) {
      console.error("Activity log failed (POST /api/contact):", logErr);
    }

    return NextResponse.json(
      { ok: true, id: result.insertId, message: "Pesan berhasil dikirim." },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/contact error:", err);
    return NextResponse.json(
      { error: "Gagal menyimpan pesan ke database." },
      { status: 500 }
    );
  }
}