import type { RowDataPacket } from "mysql2/promise";
import { redirect } from "next/navigation";
import { AdminShell } from "@/app/admin/components/AdminShell";
import { type RoleItem, type UserRow, UsersManagerClient } from "@/app/admin/users/UsersManagerClient";
import { getCurrentAdmin, hasAdminRole } from "@/lib/auth";
import { query } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  const user = await getCurrentAdmin();
  if (!user) {
    redirect("/admin/login");
  }
  if (!hasAdminRole(user, ["super_admin", "admin"])) {
    redirect("/admin");
  }

  const userRows = await query<RowDataPacket[]>(
    `SELECT u.id, u.name, u.email, u.is_active, u.created_at,
            COALESCE(GROUP_CONCAT(r.id ORDER BY r.id SEPARATOR ','), '') AS role_ids,
            COALESCE(GROUP_CONCAT(r.name ORDER BY r.id SEPARATOR ','), '') AS role_names
     FROM users u
     LEFT JOIN user_roles ur ON ur.user_id = u.id
     LEFT JOIN roles r ON r.id = ur.role_id
     GROUP BY u.id, u.name, u.email, u.is_active, u.created_at
     ORDER BY u.created_at DESC`,
  );

  const roleRows = await query<RowDataPacket[]>(
    "SELECT id, name, description FROM roles ORDER BY id ASC",
  );

  const initialUsers: UserRow[] = userRows.map((row) => ({
    id: Number(row.id),
    name: String(row.name),
    email: String(row.email),
    is_active: Boolean(row.is_active),
    role_ids: String(row.role_ids || "")
      .split(",")
      .filter(Boolean)
      .map(Number),
    role_names: String(row.role_names || "")
      .split(",")
      .filter(Boolean),
    created_at: new Date(row.created_at).toISOString(),
  }));

  const roles: RoleItem[] = roleRows.map((r) => ({
    id: Number(r.id),
    name: String(r.name),
    description: r.description ? String(r.description) : null,
  }));

  return (
    <AdminShell
      subtitle="Create users, toggle active status, and manage user_roles assignments."
      title="Users & Role Assignments"
      user={user}
    >
      <UsersManagerClient
        currentUserId={user.id}
        initialUsers={initialUsers}
        roles={roles}
      />
    </AdminShell>
  );
}
