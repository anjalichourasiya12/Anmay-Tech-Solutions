import {
  CheckCircle2,
  Inbox,
  Mail,
  Shield,
  Users,
} from "lucide-react";
import type { RowDataPacket } from "mysql2/promise";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AdminShell } from "@/app/admin/components/AdminShell";
import { getCurrentAdmin } from "@/lib/auth";
import { query } from "@/lib/db";

export const dynamic = "force-dynamic";

const contactBadgeMap: Record<string, string> = {
  unread: "bg-amber-50 text-amber-700 border-amber-200",
  read: "bg-blue-50 text-blue-700 border-blue-200",
  replied: "bg-emerald-50 text-emerald-700 border-emerald-200",
  archived: "bg-slate-100 text-slate-600 border-slate-200",
};

export default async function AdminDashboardPage() {
  const user = await getCurrentAdmin();
  if (!user) {
    redirect("/admin/login");
  }

  let stats = {
    totalContacts: 0,
    unreadContacts: 0,
    repliedContacts: 0,
    totalUsers: 0,
    totalRoles: 0,
  };
  let recentContacts: RowDataPacket[] = [];
  let dbError = "";

  try {
    const [contactCounts] = await query<RowDataPacket[]>(
      `SELECT COUNT(*) AS total,
              SUM(CASE WHEN status = 'unread' THEN 1 ELSE 0 END) AS unread_count,
              SUM(CASE WHEN status = 'replied' THEN 1 ELSE 0 END) AS replied_count
       FROM contact_us`,
    );
    const [userCounts] = await query<RowDataPacket[]>("SELECT COUNT(*) AS total FROM users");
    const [roleCounts] = await query<RowDataPacket[]>("SELECT COUNT(*) AS total FROM roles");

    stats = {
      totalContacts: Number(contactCounts?.total || 0),
      unreadContacts: Number(contactCounts?.unread_count || 0),
      repliedContacts: Number(contactCounts?.replied_count || 0),
      totalUsers: Number(userCounts?.total || 0),
      totalRoles: Number(roleCounts?.total || 0),
    };

    recentContacts = await query<RowDataPacket[]>(
      "SELECT id, name, email, service, subject, status, created_at FROM contact_us ORDER BY created_at DESC LIMIT 8",
    );
  } catch (err) {
    dbError = err instanceof Error ? err.message : "Database connection error";
  }

  const statCards = [
    {
      label: "Total Inquiries",
      value: stats.totalContacts,
      href: "/admin/contacts",
      icon: Mail,
      accent: "bg-blue-50 text-[#0A5BD7]",
    },
    {
      label: "Unread Inquiries",
      value: stats.unreadContacts,
      href: "/admin/contacts",
      icon: Inbox,
      accent: "bg-amber-50 text-amber-700",
    },
    {
      label: "Replied",
      value: stats.repliedContacts,
      href: "/admin/contacts",
      icon: CheckCircle2,
      accent: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Total Users",
      value: stats.totalUsers,
      href: "/admin/users",
      icon: Users,
      accent: "bg-indigo-50 text-indigo-700",
    },
    {
      label: "Active Roles",
      value: stats.totalRoles,
      href: "/admin/roles",
      icon: Shield,
      accent: "bg-slate-100 text-slate-700",
    },
  ];

  return (
    <AdminShell
      subtitle="Live overview of contact inquiries, users, and roles."
      title="Dashboard"
      user={user}
    >
      {dbError ? (
        <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-700">
          MySQL Error: {dbError}
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {statCards.map((card) => (
          <Link
            className="flex items-center justify-between rounded-[20px] border border-[#E2E8F0] bg-white p-5 shadow-[0_6px_22px_rgba(15,23,42,0.04)] hover:border-[#0A5BD7]"
            href={card.href}
            key={card.label}
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                {card.label}
              </span>
              <strong className="mt-1.5 block text-3xl font-black text-[#07142B]">
                {card.value}
              </strong>
            </div>
            <div className={`grid h-11 w-11 place-items-center rounded-2xl ${card.accent}`}>
              <card.icon className="h-5 w-5" />
            </div>
          </Link>
        ))}
      </div>

      <section className="mt-6 rounded-[22px] border border-[#E2E8F0] bg-white p-6 shadow-[0_6px_22px_rgba(15,23,42,0.04)]">
        <div className="mb-4 flex items-center justify-between border-b border-[#F1F5F9] pb-3.5">
          <div>
            <h2 className="text-lg font-black text-[#07142B]">Recent Contact Inquiries</h2>
            <p className="text-xs text-[#64748B]">Latest submissions from /contact</p>
          </div>
          <Link
            className="rounded-lg bg-[#EFF6FF] px-3 py-1.5 text-xs font-bold text-[#0A5BD7] hover:bg-[#DBEAFE]"
            href="/admin/contacts"
          >
            Manage All →
          </Link>
        </div>
        {recentContacts.length === 0 ? (
          <p className="py-6 text-center text-sm text-[#64748B]">No contact inquiries yet.</p>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {recentContacts.map((item) => (
              <div
                className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3"
                key={item.id}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#0A5BD7] text-xs font-black text-white">
                    {String(item.name || "C").charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-extrabold text-[#07142B]">
                      {item.name} — {item.subject}
                    </p>
                    <p className="truncate text-xs text-[#64748B]">
                      {item.email}
                      {item.service ? ` · ${item.service}` : ""}
                    </p>
                  </div>
                </div>
                <span
                  className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                    contactBadgeMap[String(item.status)] || "bg-slate-100 text-slate-700"
                  }`}
                >
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </AdminShell>
  );
}
