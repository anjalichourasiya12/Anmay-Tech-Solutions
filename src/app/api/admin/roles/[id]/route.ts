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
  const roleId = Number(id);
  if (!Number.isInteger(roleId) || roleId <= 0) {
    return NextResponse.json({ error: "Invalid role ID" }, { status: 400 });
  }

  const body = await request.json();
  const name = String(body.name || "").trim().toLowerCase().replace(/\s+/g, "_");
  const description = String(body.description || "").trim() || null;

  if (name.length < 2) {
    return NextResponse.json({ error: "Role name is required." }, { status: 400 });
  }

  await query("UPDATE roles SET name = ?, description = ? WHERE id = ?", [name, description, roleId]);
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
  const roleId = Number(id);
  if (!Number.isInteger(roleId) || roleId <= 0) {
    return NextResponse.json({ error: "Invalid role ID" }, { status: 400 });
  }

  await query("DELETE FROM roles WHERE id = ?", [roleId]);
  return NextResponse.json({ ok: true });
}
