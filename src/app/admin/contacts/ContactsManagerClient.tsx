"use client";

import { Mail, PhoneCall, Search, Trash2 } from "lucide-react";
import { useState } from "react";

export type ContactRow = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  status: "unread" | "read" | "replied" | "archived";
  created_at: string;
};

const statuses: ContactRow["status"][] = ["unread", "read", "replied", "archived"];

const statusBadgeStyles: Record<ContactRow["status"], string> = {
  unread: "border-amber-200 bg-amber-50 text-amber-700",
  read: "border-blue-200 bg-blue-50 text-blue-700",
  replied: "border-emerald-200 bg-emerald-50 text-emerald-700",
  archived: "border-slate-200 bg-slate-100 text-slate-600",
};

export function ContactsManagerClient({
  initialContacts,
  canDelete,
  canEdit,
}: {
  initialContacts: ContactRow[];
  canDelete: boolean;
  canEdit: boolean;
}) {
  const [contacts, setContacts] = useState<ContactRow[]>(initialContacts);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [feedback, setFeedback] = useState("");

  const filtered = contacts.filter((item) => {
    if (statusFilter !== "all" && item.status !== statusFilter) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      item.name.toLowerCase().includes(q) ||
      item.email.toLowerCase().includes(q) ||
      item.subject.toLowerCase().includes(q) ||
      (item.phone || "").toLowerCase().includes(q)
    );
  });

  const updateStatus = async (id: number, status: ContactRow["status"]) => {
    setFeedback("");
    const res = await fetch(`/api/admin/contacts/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setContacts((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)));
      setFeedback("Contact message updated.");
    } else {
      const data = await res.json();
      setFeedback(data.error || "Update failed.");
    }
  };

  const deleteContact = async (id: number) => {
    if (!confirm("Delete this contact message permanently?")) return;
    setFeedback("");
    const res = await fetch(`/api/admin/contacts/${id}`, { method: "DELETE" });
    if (res.ok) {
      setContacts((prev) => prev.filter((c) => c.id !== id));
      setFeedback("Contact message deleted.");
    } else {
      const data = await res.json();
      setFeedback(data.error || "Delete failed.");
    }
  };

  return (
    <div className="space-y-5">
      <div className="rounded-[20px] border border-[#E2E8F0] bg-white p-4 shadow-[0_6px_20px_rgba(15,23,42,0.03)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              className={`rounded-xl px-3.5 py-2 text-xs font-bold ${
                statusFilter === "all"
                  ? "bg-[#07142B] text-white"
                  : "bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0]"
              }`}
              onClick={() => setStatusFilter("all")}
              type="button"
            >
              All ({contacts.length})
            </button>
            {statuses.map((s) => {
              const count = contacts.filter((c) => c.status === s).length;
              return (
                <button
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold uppercase ${
                    statusFilter === s
                      ? "bg-[#0A5BD7] text-white"
                      : "bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0]"
                  }`}
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  type="button"
                >
                  {s} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative min-w-[260px] flex-1 sm:max-w-[340px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
            <input
              className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] py-2 pl-9 pr-3 text-sm outline-none focus:border-[#0A5BD7] focus:bg-white"
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email, phone, subject..."
              type="text"
              value={search}
            />
          </div>
        </div>
      </div>

      {feedback ? (
        <div className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs font-bold text-[#0A5BD7]">
          {feedback}
        </div>
      ) : null}

      {filtered.length === 0 ? (
        <div className="rounded-[20px] border border-[#E2E8F0] bg-white p-10 text-center text-sm font-medium text-[#64748B]">
          No contact messages match the current filter.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => (
            <article
              className="rounded-[22px] border border-[#E2E8F0] bg-white p-5 shadow-[0_6px_22px_rgba(15,23,42,0.04)]"
              key={item.id}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#0A5BD7] text-sm font-black text-white">
                    {item.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-black text-[#07142B]">{item.subject}</h3>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase ${statusBadgeStyles[item.status]}`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-semibold text-[#64748B]">
                      {item.name} · {item.email}
                      {item.phone ? ` · ${item.phone}` : ""} ·{" "}
                      {new Date(item.created_at).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5 text-xs font-bold text-[#334155] hover:border-[#0A5BD7] hover:text-[#0A5BD7]"
                    href={`mailto:${item.email}?subject=${encodeURIComponent(`Re: ${item.subject}`)}`}
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Reply
                  </a>
                  {item.phone ? (
                    <a
                      className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5 text-xs font-bold text-[#334155] hover:border-[#0A5BD7] hover:text-[#0A5BD7]"
                      href={`tel:${item.phone}`}
                    >
                      <PhoneCall className="h-3.5 w-3.5" />
                      Call
                    </a>
                  ) : null}

                  <select
                    className="rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-2.5 py-1.5 text-xs font-bold uppercase text-[#07142B] outline-none focus:border-[#0A5BD7]"
                    disabled={!canEdit}
                    onChange={(e) =>
                      updateStatus(item.id, e.target.value as ContactRow["status"])
                    }
                    value={item.status}
                  >
                    {statuses.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>

                  {canDelete ? (
                    <button
                      className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-bold text-red-700 hover:bg-red-100"
                      onClick={() => deleteContact(item.id)}
                      type="button"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete
                    </button>
                  ) : null}
                </div>
              </div>

              <p className="mt-3.5 rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] p-3.5 text-sm leading-relaxed text-[#334155]">
                {item.message}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
