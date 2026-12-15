import type { RowDataPacket } from "mysql2/promise";
import { redirect } from "next/navigation";
import { AdminShell } from "@/app/admin/components/AdminShell";
import { LeadsManagerClient, type LeadRow, type StaffOption } from "@/app/admin/leads/LeadsManagerClient";
import { getCurrentAdmin, hasAdminRole } from "@/lib/auth";
import { query } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminLeadsPage() {
  const user = await getCurrentAdmin();
  if (!user) {
    redirect("/admin/login");
  }

  const rows = await query<RowDataPacket[]>(
    `SELECT l.*, u.name AS assigned_user_name
     FROM leads l
     LEFT JOIN users u ON u.id = l.assigned_to
     ORDER BY l.created_at DESC`,
  );

  const staffRows = await query<RowDataPacket[]>(
    "SELECT id, name FROM users WHERE is_active = 1 ORDER BY name ASC",
  );

  const initialLeads: LeadRow[] = rows.map((row) => ({
    id: Number(row.id),
    name: String(row.name),
    email: String(row.email),
    phone: String(row.phone),
    company: row.company ? String(row.company) : null,
    service: row.service ? String(row.service) : null,
    budget: row.budget ? String(row.budget) : null,
    message: String(row.message),
    source: String(row.source),
    status: row.status as LeadRow["status"],
    assigned_to: row.assigned_to ? Number(row.assigned_to) : null,
    assigned_user_name: row.assigned_user_name ? String(row.assigned_user_name) : null,
    notes: row.notes ? String(row.notes) : null,
    created_at: new Date(row.created_at).toISOString(),
  }));

  const staff: StaffOption[] = staffRows.map((s) => ({
    id: Number(s.id),
    name: String(s.name),
  }));

  return (
    <AdminShell
      subtitle="View, filter, assign, and update project leads from /lead."
      title="Leads Management"
      user={user}
    >
      <LeadsManagerClient
        canDelete={hasAdminRole(user, ["super_admin", "admin"])}
        canEdit={hasAdminRole(user, ["super_admin", "admin", "sales"])}
        initialLeads={initialLeads}
        staff={staff}
      />
    </AdminShell>
  );
}
