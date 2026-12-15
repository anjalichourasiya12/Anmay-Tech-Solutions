import type { RowDataPacket } from "mysql2/promise";
import { redirect } from "next/navigation";
import { AdminShell } from "@/app/admin/components/AdminShell";
import { type RoleRow, RolesManagerClient } from "@/app/admin/roles/RolesManagerClient";
import { getCurrentAdmin, hasAdminRole } from "@/lib/auth";
import { query } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminRolesPage() {
  const user = await getCurrentAdmin();
  if (!user) {
    redirect("/admin/login");
  }
  if (!hasAdminRole(user, ["super_admin", "admin"])) {
    redirect("/admin");
  }

  const rows = await query<RowDataPacket[]>(
    `SELECT r.id, r.name, r.description, COUNT(ur.user_id) AS user_count
     FROM roles r
     LEFT JOIN user_roles ur ON ur.role_id = r.id
     GROUP BY r.id, r.name, r.description
     ORDER BY r.id ASC`,
  );

  const initialRoles: RoleRow[] = rows.map((row) => ({
    id: Number(row.id),
    name: String(row.name),
    description: row.description ? String(row.description) : null,
    user_count: Number(row.user_count || 0),
  }));

  return (
    <AdminShell
      subtitle="Manage system roles used in user_roles."
      title="Roles Management"
      user={user}
    >
      <RolesManagerClient initialRoles={initialRoles} />
    </AdminShell>
  );
}
