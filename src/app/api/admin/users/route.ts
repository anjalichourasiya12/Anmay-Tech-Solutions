import bcrypt from "bcryptjs";
import type { ResultSetHeader, RowDataPacket } from "mysql2/promise";
import { NextResponse } from "next/server";
import { getCurrentAdmin, hasAdminRole } from "@/lib/auth";
import { query } from "@/lib/db";

export async function GET() {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!hasAdminRole(admin, ["super_admin", "admin"])) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const users = await query<RowDataPacket[]>(
    `SELECT u.id, u.name, u.email, u.is_active, u.created_at,
            COALESCE(GROUP_CONCAT(r.id ORDER BY r.id SEPARATOR ','), '') AS role_ids,
            COALESCE(GROUP_CONCAT(r.name ORDER BY r.id SEPARATOR ','), '') AS role_names
     FROM users u
     LEFT JOIN user_roles ur ON ur.user_id = u.id
     LEFT JOIN roles r ON r.id = ur.role_id
     GROUP BY u.id, u.name, u.email, u.is_active, u.created_at
     ORDER BY u.created_at DESC`,
  );

  return NextResponse.json({ users });
}

export async function POST(request: Request) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!hasAdminRole(admin, ["super_admin", "admin"])) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    const isActive = body.is_active === false ? 0 : 1;
    const roleIds = Array.isArray(body.role_ids)
      ? body.role_ids.map(Number).filter((id: number) => Number.isInteger(id) && id > 0)
      : [];

    if (name.length < 2 || !email.includes("@") || password.length < 6) {
      return NextResponse.json(
        { error: "Name, valid email, and password (min 6 chars) are required." },
        { status: 400 },
      );
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const result = await query<ResultSetHeader>(
      "INSERT INTO users (name, email, password_hash, is_active) VALUES (?, ?, ?, ?)",
      [name, email, passwordHash, isActive],
    );

    const userId = result.insertId;
    for (const roleId of roleIds) {
      await query("INSERT IGNORE INTO user_roles (user_id, role_id) VALUES (?, ?)", [userId, roleId]);
    }

    return NextResponse.json({ ok: true, id: userId }, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error && err.message.includes("Duplicate")
      ? "A user with this email already exists."
      : "Failed to create user.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
