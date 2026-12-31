// scripts/seed-admin.mjs
import "dotenv/config";
import mysql from "mysql2/promise";
import bcrypt from "bcryptjs";

async function main() {
  const email = process.env.ADMIN_EMAIL;
  const passwordHash = process.env.ADMIN_PASSWORD_HASH;

  if (!email || !passwordHash) {
    throw new Error("ADMIN_EMAIL dan ADMIN_PASSWORD_HASH wajib ada di .env.local");
  }

  // Validasi format bcrypt hash; jika belum valid, beri petunjuk
  if (!passwordHash.startsWith("$2")) {
    const sample = await bcrypt.hash(passwordHash, 10);
    console.log("Gunakan hash bcrypt ini di .env.local:", sample);
    return;
  }

  const pool = mysql.createPool({
    host: process.env.TIDB_HOST,
    port: Number(process.env.TIDB_PORT || 4000),
    user: process.env.TIDB_USER,
    password: process.env.TIDB_PASSWORD,
    database: process.env.TIDB_DATABASE,
    ssl: { minVersion: "TLSv1.2", rejectUnauthorized: true },
  });

  await pool.execute(
    `INSERT INTO users (email, password_hash, role)
     VALUES (?, ?, 'admin')
     ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash)`,
    [email.toLowerCase().trim(), passwordHash]
  );

  console.log(`Admin user synced: ${email}`);
  await pool.end();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});