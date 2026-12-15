import type { RowDataPacket } from "mysql2/promise";
import { redirect } from "next/navigation";
import { AdminShell } from "@/app/admin/components/AdminShell";
import { ContactsManagerClient, type ContactRow } from "@/app/admin/contacts/ContactsManagerClient";
import { getCurrentAdmin, hasAdminRole } from "@/lib/auth";
import { query } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminContactsPage() {
  const user = await getCurrentAdmin();
  if (!user) {
    redirect("/admin/login");
  }

  const rows = await query<RowDataPacket[]>(
    "SELECT * FROM contact_us ORDER BY created_at DESC",
  );

  const initialContacts: ContactRow[] = rows.map((row) => ({
    id: Number(row.id),
    name: String(row.name),
    email: String(row.email),
    phone: row.phone ? String(row.phone) : null,
    subject: String(row.subject),
    message: String(row.message),
    status: row.status as ContactRow["status"],
    created_at: new Date(row.created_at).toISOString(),
  }));

  return (
    <AdminShell
      subtitle="Manage messages submitted through /contact."
      title="Contact Us Messages"
      user={user}
    >
      <ContactsManagerClient
        canDelete={hasAdminRole(user, ["super_admin", "admin"])}
        canEdit={hasAdminRole(user, ["super_admin", "admin", "sales"])}
        initialContacts={initialContacts}
      />
    </AdminShell>
  );
}
