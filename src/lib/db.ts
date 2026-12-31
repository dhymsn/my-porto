// src/lib/db.ts
import mysql, { type Pool } from "mysql2/promise";

declare global {
  // eslint-disable-next-line no-var
  var __tidbPool: Pool | undefined;
}

function createPool(): Pool {
  const host = process.env.DATABASE_HOST ?? process.env.TIDB_HOST;
  const port = Number(
    process.env.DATABASE_PORT ?? process.env.TIDB_PORT ?? 4000
  );
  const user = process.env.DATABASE_USER ?? process.env.TIDB_USER;
  const password = process.env.DATABASE_PASSWORD ?? process.env.TIDB_PASSWORD;
  const database = process.env.DATABASE_NAME ?? process.env.TIDB_DATABASE;

  if (!host || !user || !password || !database) {
    throw new Error(
      "Konfigurasi database TiDB Cloud di .env.local belum lengkap."
    );
  }

  const sslFlag = process.env.DATABASE_SSL ?? process.env.TIDB_SSL;
  const useSsl = sslFlag !== "false";
  const rejectUnauthorized =
    process.env.DATABASE_SSL_REJECT_UNAUTHORIZED ??
    process.env.TIDB_SSL_REJECT_UNAUTHORIZED !== "false";

  return mysql.createPool({
    host,
    port,
    user,
    password,
    database,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    maxIdle: 4,
    idleTimeout: 30000,
    enableKeepAlive: true,
    keepAliveInitialDelay: 10000,
    connectTimeout: 15000,
    ssl: useSsl
      ? {
          minVersion: "TLSv1.2",
          rejectUnauthorized: rejectUnauthorized !== "false",
        }
      : undefined,
  });
}

export const db: Pool = global.__tidbPool ?? createPool();

if (process.env.NODE_ENV !== "production") {
  global.__tidbPool = db;
}

function isRetryableDbError(err: unknown): boolean {
  if (typeof err !== "object" || err === null) return false;
  const code = "code" in err ? String((err as { code?: unknown }).code) : "";
  return (
    code === "ECONNRESET" ||
    code === "PROTOCOL_CONNECTION_LOST" ||
    code === "ETIMEDOUT" ||
    code === "EPIPE" ||
    code === "ECONNREFUSED"
  );
}

export async function executeWithRetry<T>(
  fn: () => Promise<T>,
  retries = 1
): Promise<T> {
  try {
    return await fn();
  } catch (err) {
    if (retries > 0 && isRetryableDbError(err)) {
      return executeWithRetry(fn, retries - 1);
    }
    throw err;
  }
}

export async function writeActivityLog(params: {
  actorEmail: string;
  action: string;
  targetType?: string | null;
  targetId?: string | number | null;
  details?: string | null;
  ipAddress?: string | null;
  continents?: string | null;
  country?: string | null;
}) {
  await executeWithRetry(() =>
    db.execute(
      `INSERT INTO activity_logs
        (actor_email, action, target_type, target_id, details, ip_address, continents, country)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        params.actorEmail,
        params.action,
        params.targetType ?? null,
        params.targetId !== undefined && params.targetId !== null
          ? String(params.targetId)
          : null,
        params.details ?? null,
        params.ipAddress ?? null,
        params.continents ?? null,
        params.country ?? null,
      ]
    )
  );
}