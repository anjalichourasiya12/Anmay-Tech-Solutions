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

  const roles = await query<RowDataPacket[]>(
    `SELECT r.id, r.name, r.description, r.created_at,
            COUNT(ur.user_id) AS user_count
     FROM roles r
     LEFT JOIN user_roles ur ON ur.role_id = r.id
     GROUP BY r.id, r.name, r.description, r.created_at
     ORDER BY r.id ASC`,
  );

  return NextResponse.json({ roles });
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
    const name = String(body.name || "").trim().toLowerCase().replace(/\s+/g, "_");
    const description = String(body.description || "").trim() || null;

    if (name.length < 2) {
      return NextResponse.json({ error: "Role name is required." }, { status: 400 });
    }

    const result = await query<ResultSetHeader>(
      "INSERT INTO roles (name, description) VALUES (?, ?)",
      [name, description],
    );

    return NextResponse.json({ ok: true, id: result.insertId }, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error && err.message.includes("Duplicate")
      ? "Role name already exists."
      : "Failed to create role.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
