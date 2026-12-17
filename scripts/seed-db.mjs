import fs from "node:fs";
import path from "node:path";
import bcrypt from "bcryptjs";
import mysql from "mysql2/promise";

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, "utf8");
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    let val = trimmed.slice(eqIndex + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!(key in process.env)) {
      process.env[key] = val;
    }
  }
}

loadEnvFile(path.resolve(process.cwd(), ".env.local"));

async function main() {
  const host = process.env.MYSQL_HOST || "127.0.0.1";
  const port = Number(process.env.MYSQL_PORT || "3306");
  const user = process.env.MYSQL_USER || "root";
  const password = process.env.MYSQL_PASSWORD ?? "";
  const database = process.env.MYSQL_DATABASE || "anmay_tech";

  const connection = await mysql.createConnection({
    host,
    port,
    user,
    password,
    allowPublicKeyRetrieval: true,
    multipleStatements: true,
  });

  try {
    const schemaPath = path.resolve(process.cwd(), "database/schema.sql");
    const schemaSql = fs.readFileSync(schemaPath, "utf8").replace(/anmay_tech/g, database);
    await connection.query(schemaSql);

    // Ensure contact_us has extended inquiry columns if table existed from earlier schema
    const extraContactColumns = [
      "ALTER TABLE contact_us ADD COLUMN company VARCHAR(160) NULL AFTER phone",
      "ALTER TABLE contact_us ADD COLUMN service VARCHAR(120) NULL AFTER company",
      "ALTER TABLE contact_us ADD COLUMN budget VARCHAR(80) NULL AFTER service",
      "ALTER TABLE contact_us ADD COLUMN assigned_to INT UNSIGNED NULL AFTER status",
      "ALTER TABLE contact_us ADD COLUMN notes TEXT NULL AFTER assigned_to",
    ];
    for (const alterSql of extraContactColumns) {
      try {
        await connection.execute(alterSql);
      } catch (err) {
        if (err?.code !== "ER_DUP_FIELDNAME") {
          throw err;
        }
      }
    }

    const defaultRoles = [
      ["super_admin", "Full access to leads, contacts, users, and roles"],
      ["admin", "Manage leads, contacts, users, and roles"],
      ["sales", "Manage and follow up on leads and contacts"],
      ["viewer", "Read-only access to dashboard, leads, and contacts"],
    ];

    for (const [name, description] of defaultRoles) {
      await connection.execute(
        "INSERT IGNORE INTO roles (name, description) VALUES (?, ?)",
        [name, description],
      );
    }

    const adminEmail = process.env.SEED_ADMIN_EMAIL || "techmayank75@gmail.com";
    const adminPassword = process.env.SEED_ADMIN_PASSWORD || "Admin@@##012522";
    const adminName = process.env.SEED_ADMIN_NAME || "Mayank (Super Admin)";

    const [existingUsers] = await connection.execute(
      "SELECT id FROM users WHERE email = ? LIMIT 1",
      [adminEmail],
    );

    let adminUserId;
    if (existingUsers.length > 0) {
      adminUserId = existingUsers[0].id;
    } else {
      const passwordHash = await bcrypt.hash(adminPassword, 10);
      const [result] = await connection.execute(
        "INSERT INTO users (name, email, password_hash, is_active) VALUES (?, ?, ?, 1)",
        [adminName, adminEmail, passwordHash],
      );
      adminUserId = result.insertId;
    }

    const [roleRows] = await connection.execute(
      "SELECT id FROM roles WHERE name = 'super_admin' LIMIT 1",
    );
    if (roleRows.length > 0) {
      await connection.execute(
        "INSERT IGNORE INTO user_roles (user_id, role_id) VALUES (?, ?)",
        [adminUserId, roleRows[0].id],
      );
    }

    console.log(`Database "${database}" initialized and seeded successfully.`);
    console.log(`Admin login: ${adminEmail} / ${adminPassword}`);
  } finally {
    await connection.end();
  }
}

main().catch((err) => {
  console.error("Failed to seed database:", err.message || err);
  process.exit(1);
});
