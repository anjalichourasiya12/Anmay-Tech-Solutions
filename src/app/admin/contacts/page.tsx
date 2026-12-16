import type { RowDataPacket } from "mysql2/promise";
import { redirect } from "next/navigation";
import { AdminShell } from "@/app/admin/components/AdminShell";
import {
  type ContactRow,
  ContactsManagerClient,
  type StaffOption,
} from "@/app/admin/contacts/ContactsManagerClient";
import { getCurrentAdmin, hasAdminRole } from "@/lib/auth";
import { query } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminContactsPage() {
  const user = await getCurrentAdmin();
  if (!user) {
    redirect("/admin/login");
  }

  const rows = await query<RowDataPacket[]>(
    `SELECT c.*, u.name AS assigned_user_name
     FROM contact_us c
     LEFT JOIN users u ON u.id = c.assigned_to
     ORDER BY c.created_at DESC`,
  );

  const staffRows = await query<RowDataPacket[]>(
    "SELECT id, name FROM users WHERE is_active = 1 ORDER BY name ASC",
  );

  const initialContacts: ContactRow[] = rows.map((row) => ({
    id: Number(row.id),
    name: String(row.name),
    email: String(row.email),
    phone: row.phone ? String(row.phone) : null,
    company: row.company ? String(row.company) : null,
    service: row.service ? String(row.service) : null,
    budget: row.budget ? String(row.budget) : null,
    subject: String(row.subject),
    message: String(row.message),
    status: row.status as ContactRow["status"],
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
      subtitle="View, filter, assign, and manage all inquiries submitted through /contact."
      title="Contact Inquiries"
      user={user}
    >
      <ContactsManagerClient
        canDelete={hasAdminRole(user, ["super_admin", "admin"])}
        canEdit={hasAdminRole(user, ["super_admin", "admin", "sales"])}
        initialContacts={initialContacts}
        staff={staff}
      />
    </AdminShell>
  );
}
