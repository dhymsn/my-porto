import { NextResponse, type NextRequest } from "next/server";
import type { ResultSetHeader } from "mysql2/promise";
import { db } from "@/lib/db";
import { getClientIp } from "@/lib/auth";
import { getCountryFromRequest } from "@/lib/geo";

export const dynamic = "force-dynamic";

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
    const rawCountry = await Promise.resolve(getCountryFromRequest(req));
    const country =
      typeof rawCountry === "string" && rawCountry.trim()
        ? rawCountry.trim().slice(0, 100)
        : null;
    const continents = getContinentFromCountry(country);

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