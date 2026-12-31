// src/lib/session-token.ts
export const SESSION_COOKIE_NAME = "admin_session";
export const SESSION_TTL_SECONDS = 60 * 60 * 24; // 24 jam

export interface AdminSessionPayload {
  email: string;
  role: "admin";
  exp: number;
}

function getSessionSecret(): string {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error("SESSION_SECRET belum dikonfigurasi dengan aman.");
  }
  return secret;
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}

function base64UrlToBytes(input: string): Uint8Array<ArrayBuffer> {
  const padded = input.replace(/-/g, "+").replace(/_/g, "/");
  const padLength = (4 - (padded.length % 4)) % 4;
  const binary = atob(padded + "=".repeat(padLength));
  const buffer = new ArrayBuffer(binary.length);
  const bytes = new Uint8Array(buffer);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function importHmacKey(secret: string): Promise<CryptoKey> {
  const enc = new TextEncoder();
  return crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

export async function signSessionTokenEdge(email: string): Promise<string> {
  const payload: AdminSessionPayload = {
    email: email.toLowerCase().trim(),
    role: "admin",
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };

  const enc = new TextEncoder();
  const encodedPayload = bytesToBase64Url(enc.encode(JSON.stringify(payload)));
  const key = await importHmacKey(getSessionSecret());
  const sigBuffer = await crypto.subtle.sign(
    "HMAC",
    key,
    enc.encode(encodedPayload)
  );
  const signature = bytesToBase64Url(new Uint8Array(sigBuffer));

  return `${encodedPayload}.${signature}`;
}

export async function verifySessionTokenEdge(
  token?: string | null
): Promise<AdminSessionPayload | null> {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [encodedPayload, signature] = parts;
  const sigBytes = base64UrlToBytes(signature);
  const enc = new TextEncoder();
  const key = await importHmacKey(getSessionSecret());

  const valid = await crypto.subtle.verify(
    "HMAC",
    key,
    sigBytes,
    enc.encode(encodedPayload)
  );
  if (!valid) return null;

  try {
    const json = new TextDecoder().decode(base64UrlToBytes(encodedPayload));
    const parsed = JSON.parse(json) as AdminSessionPayload;
    if (parsed.role !== "admin" || !parsed.email || !parsed.exp) return null;
    if (parsed.exp < Math.floor(Date.now() / 1000)) return null;
    return parsed;
  } catch {
    return null;
  }
}