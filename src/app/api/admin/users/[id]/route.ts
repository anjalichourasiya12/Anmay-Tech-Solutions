import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { getCurrentAdmin, hasAdminRole } from "@/lib/auth";
import { query } from "@/lib/db";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!hasAdminRole(admin, ["super_admin", "admin"])) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await context.params;
  const userId = Number(id);
  if (!Number.isInteger(userId) || userId <= 0) {
    return NextResponse.json({ error: "Invalid user ID" }, { status: 400 });
  }

  const body = await request.json();
  const updates: string[] = [];
  const params: unknown[] = [];

  if (body.name !== undefined) {
    updates.push("name = ?");
    params.push(String(body.name || "").trim());
  }
  if (body.email !== undefined) {
    updates.push("email = ?");
    params.push(String(body.email || "").trim().toLowerCase());
  }
  if (body.is_active !== undefined) {
    updates.push("is_active = ?");
    params.push(body.is_active ? 1 : 0);
  }
  if (body.password && String(body.password).length >= 6) {
    const hash = await bcrypt.hash(String(body.password), 10);
    updates.push("password_hash = ?");
    params.push(hash);
  }

  if (updates.length > 0) {
    params.push(userId);
    await query(`UPDATE users SET ${updates.join(", ")} WHERE id = ?`, params);
  }

  if (Array.isArray(body.role_ids)) {
    const roleIds = body.role_ids.map(Number).filter((rId: number) => Number.isInteger(rId) && rId > 0);
    await query("DELETE FROM user_roles WHERE user_id = ?", [userId]);
    for (const roleId of roleIds) {
      await query("INSERT IGNORE INTO user_roles (user_id, role_id) VALUES (?, ?)", [userId, roleId]);
    }
  }

  return NextResponse.json({ ok: true });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!hasAdminRole(admin, ["super_admin", "admin"])) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await context.params;
  const userId = Number(id);
  if (!Number.isInteger(userId) || userId <= 0) {
    return NextResponse.json({ error: "Invalid user ID" }, { status: 400 });
  }
  if (userId === admin.id) {
    return NextResponse.json({ error: "You cannot delete your own active admin account." }, { status: 400 });
  }

  await query("DELETE FROM users WHERE id = ?", [userId]);
  return NextResponse.json({ ok: true });
}
