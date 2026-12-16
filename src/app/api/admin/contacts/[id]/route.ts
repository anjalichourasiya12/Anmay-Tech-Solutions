import { NextResponse } from "next/server";
import { getCurrentAdmin, hasAdminRole } from "@/lib/auth";
import { query } from "@/lib/db";

const VALID_STATUSES = ["unread", "read", "replied", "archived"];

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!hasAdminRole(admin, ["super_admin", "admin", "sales"])) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await context.params;
  const contactId = Number(id);
  if (!Number.isInteger(contactId) || contactId <= 0) {
    return NextResponse.json({ error: "Invalid contact ID" }, { status: 400 });
  }

  const body = await request.json();
  const updates: string[] = [];
  const params: unknown[] = [];

  if (body.status !== undefined) {
    const status = String(body.status);
    if (!VALID_STATUSES.includes(status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }
    updates.push("status = ?");
    params.push(status);
  }

  if (body.assigned_to !== undefined) {
    const assignedTo = body.assigned_to ? Number(body.assigned_to) : null;
    updates.push("assigned_to = ?");
    params.push(assignedTo);
  }

  if (body.notes !== undefined) {
    updates.push("notes = ?");
    params.push(String(body.notes || ""));
  }

  if (updates.length === 0) {
    return NextResponse.json({ error: "No fields to update" }, { status: 400 });
  }

  params.push(contactId);
  await query(`UPDATE contact_us SET ${updates.join(", ")} WHERE id = ?`, params);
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
  const contactId = Number(id);
  if (!Number.isInteger(contactId) || contactId <= 0) {
    return NextResponse.json({ error: "Invalid contact ID" }, { status: 400 });
  }

  await query("DELETE FROM contact_us WHERE id = ?", [contactId]);
  return NextResponse.json({ ok: true });
}
