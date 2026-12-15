"use client";

import {
  ChevronDown,
  ChevronUp,
  Mail,
  MessageCircle,
  PhoneCall,
  Save,
  Search,
  Trash2,
} from "lucide-react";
import { Fragment, useState } from "react";

export type LeadRow = {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: string | null;
  service: string | null;
  budget: string | null;
  message: string;
  source: string;
  status: "new" | "contacted" | "qualified" | "converted" | "closed";
  assigned_to: number | null;
  assigned_user_name: string | null;
  notes: string | null;
  created_at: string;
};

export type StaffOption = {
  id: number;
  name: string;
};

const statuses: LeadRow["status"][] = ["new", "contacted", "qualified", "converted", "closed"];

const statusSelectStyles: Record<LeadRow["status"], string> = {
  new: "border-blue-200 bg-blue-50 text-blue-700",
  contacted: "border-amber-200 bg-amber-50 text-amber-700",
  qualified: "border-indigo-200 bg-indigo-50 text-indigo-700",
  converted: "border-emerald-200 bg-emerald-50 text-emerald-700",
  closed: "border-slate-200 bg-slate-100 text-slate-600",
};

function formatDate(iso: string) {
  return new Date(iso).toISOString().slice(0, 16).replace("T", " ");
}

export function LeadsManagerClient({
  initialLeads,
  staff,
  canDelete,
  canEdit,
}: {
  initialLeads: LeadRow[];
  staff: StaffOption[];
  canDelete: boolean;
  canEdit: boolean;
}) {
  const [leads, setLeads] = useState<LeadRow[]>(initialLeads);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [expandedId, setExpandedId] = useState<number | null>(initialLeads[0]?.id ?? null);
  const [noteDrafts, setNoteDrafts] = useState<Record<number, string>>(() =>
    Object.fromEntries(initialLeads.map((l) => [l.id, l.notes || ""])),
  );
  const [feedback, setFeedback] = useState("");

  const filtered = leads.filter((lead) => {
    if (statusFilter !== "all" && lead.status !== statusFilter) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      lead.name.toLowerCase().includes(q) ||
      lead.email.toLowerCase().includes(q) ||
      lead.phone.toLowerCase().includes(q) ||
      (lead.company || "").toLowerCase().includes(q) ||
      (lead.service || "").toLowerCase().includes(q)
    );
  });

  const updateLead = async (id: number, patch: Partial<LeadRow>) => {
    setFeedback("");
    const res = await fetch(`/api/admin/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      setLeads((prev) =>
        prev.map((item) => (item.id === id ? { ...item, ...patch } : item)),
      );
      setFeedback("Lead updated successfully.");
    } else {
      const data = await res.json();
      setFeedback(data.error || "Update failed.");
    }
  };

  const deleteLead = async (id: number) => {
    if (!confirm("Delete this lead permanently?")) return;
    setFeedback("");
    const res = await fetch(`/api/admin/leads/${id}`, { method: "DELETE" });
    if (res.ok) {
      setLeads((prev) => prev.filter((item) => item.id !== id));
      if (expandedId === id) setExpandedId(null);
      setFeedback("Lead deleted.");
    } else {
      const data = await res.json();
      setFeedback(data.error || "Delete failed.");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
              statusFilter === "all"
                ? "bg-[#07142B] text-white"
                : "bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0]"
            }`}
            onClick={() => setStatusFilter("all")}
            type="button"
          >
            All ({leads.length})
          </button>
          {statuses.map((s) => {
            const count = leads.filter((l) => l.status === s).length;
            return (
              <button
                className={`rounded-lg px-3 py-1.5 text-xs font-bold uppercase ${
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

        <div className="relative min-w-[240px] flex-1 sm:max-w-[320px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
          <input
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] py-2 pl-9 pr-3 text-sm outline-none focus:border-[#0A5BD7] focus:bg-white"
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email, phone, service..."
            type="text"
            value={search}
          />
        </div>
      </div>

      {feedback ? (
        <div className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs font-bold text-[#0A5BD7]">
          {feedback}
        </div>
      ) : null}

      <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_4px_18px_rgba(15,23,42,0.04)]">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-sm font-medium text-[#64748B]">
            No leads match the current filter.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[920px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[11px] font-extrabold uppercase tracking-wider text-[#64748B]">
                  <th className="px-5 py-3.5">Lead</th>
                  <th className="px-4 py-3.5">Contact</th>
                  <th className="px-4 py-3.5">Service &amp; Budget</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5">Assigned To</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] text-sm">
                {filtered.map((lead) => {
                  const isExpanded = expandedId === lead.id;
                  const whatsappPhone = lead.phone.replace(/[^\d]/g, "");

                  return (
                    <Fragment key={lead.id}>
                      <tr className={isExpanded ? "bg-[#F8FAFC]" : "hover:bg-[#F8FAFC]"}>
                        <td className="px-5 py-4 align-middle">
                          <div className="flex items-center gap-3">
                            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#07142B] text-xs font-black text-white">
                              {lead.name.charAt(0).toUpperCase()}
                            </div>
                            <div className="min-w-0">
                              <p className="font-extrabold text-[#07142B]">{lead.name}</p>
                              <p className="text-xs text-[#64748B]" suppressHydrationWarning>
                                {lead.company ? `${lead.company} · ` : ""}
                                {formatDate(lead.created_at)}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-4 py-4 align-middle">
                          <p className="text-xs font-semibold text-[#07142B]">{lead.email}</p>
                          <p className="mt-0.5 text-xs text-[#64748B]">{lead.phone}</p>
                        </td>

                        <td className="px-4 py-4 align-middle">
                          <p className="text-xs font-bold text-[#07142B]">
                            {lead.service || "General Inquiry"}
                          </p>
                          {lead.budget ? (
                            <span className="mt-1 inline-block rounded-md bg-[#FEF3C7] px-2 py-0.5 text-[11px] font-bold text-[#92400E]">
                              {lead.budget}
                            </span>
                          ) : null}
                        </td>

                        <td className="px-4 py-4 align-middle">
                          <select
                            className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold uppercase outline-none ${statusSelectStyles[lead.status]}`}
                            disabled={!canEdit}
                            onChange={(e) =>
                              updateLead(lead.id, { status: e.target.value as LeadRow["status"] })
                            }
                            value={lead.status}
                          >
                            {statuses.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </td>

                        <td className="px-4 py-4 align-middle">
                          <select
                            className="w-full max-w-[170px] rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#07142B] outline-none focus:border-[#0A5BD7]"
                            disabled={!canEdit}
                            onChange={(e) =>
                              updateLead(lead.id, {
                                assigned_to: e.target.value ? Number(e.target.value) : null,
                              })
                            }
                            value={lead.assigned_to ?? ""}
                          >
                            <option value="">Unassigned</option>
                            {staff.map((member) => (
                              <option key={member.id} value={member.id}>
                                {member.name}
                              </option>
                            ))}
                          </select>
                        </td>

                        <td className="px-5 py-4 text-right align-middle">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              className="inline-flex items-center gap-1 rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs font-bold text-[#07142B] hover:border-[#0A5BD7] hover:text-[#0A5BD7]"
                              onClick={() => setExpandedId(isExpanded ? null : lead.id)}
                              type="button"
                            >
                              {isExpanded ? (
                                <>
                                  Hide
                                  <ChevronUp className="h-3.5 w-3.5" />
                                </>
                              ) : (
                                <>
                                  Details
                                  <ChevronDown className="h-3.5 w-3.5" />
                                </>
                              )}
                            </button>

                            {canDelete ? (
                              <button
                                aria-label="Delete lead"
                                className="inline-flex items-center justify-center rounded-lg border border-red-200 bg-red-50 p-1.5 text-red-700 hover:bg-red-100"
                                onClick={() => deleteLead(lead.id)}
                                title="Delete lead"
                                type="button"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            ) : null}
                          </div>
                        </td>
                      </tr>

                      {isExpanded ? (
                        <tr className="bg-[#F8FAFC]">
                          <td className="px-5 pb-5 pt-2" colSpan={6}>
                            <div className="grid gap-4 rounded-xl border border-[#E2E8F0] bg-white p-4 lg:grid-cols-[1.2fr_1fr]">
                              <div>
                                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#64748B]">
                                    Project Message
                                  </span>
                                  <div className="flex flex-wrap items-center gap-1.5">
                                    <a
                                      className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-xs font-bold text-[#334155] hover:border-[#0A5BD7] hover:text-[#0A5BD7]"
                                      href={`mailto:${lead.email}`}
                                    >
                                      <Mail className="h-3.5 w-3.5" />
                                      Email
                                    </a>
                                    <a
                                      className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-xs font-bold text-[#334155] hover:border-[#0A5BD7] hover:text-[#0A5BD7]"
                                      href={`tel:${lead.phone}`}
                                    >
                                      <PhoneCall className="h-3.5 w-3.5" />
                                      Call
                                    </a>
                                    {whatsappPhone ? (
                                      <a
                                        className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 hover:bg-emerald-100"
                                        href={`https://wa.me/${whatsappPhone}`}
                                        rel="noreferrer"
                                        target="_blank"
                                      >
                                        <MessageCircle className="h-3.5 w-3.5" />
                                        WhatsApp
                                      </a>
                                    ) : null}
                                  </div>
                                </div>
                                <p className="rounded-lg border border-[#F1F5F9] bg-[#F8FAFC] p-3 text-sm leading-relaxed text-[#334155]">
                                  {lead.message}
                                </p>
                              </div>

                              <div>
                                <span className="mb-2 block text-[11px] font-extrabold uppercase tracking-wider text-[#64748B]">
                                  Internal Follow-up Notes
                                </span>
                                <div className="flex gap-2">
                                  <input
                                    className="flex-1 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-xs text-[#07142B] outline-none focus:border-[#0A5BD7] focus:bg-white"
                                    disabled={!canEdit}
                                    onChange={(e) =>
                                      setNoteDrafts((prev) => ({
                                        ...prev,
                                        [lead.id]: e.target.value,
                                      }))
                                    }
                                    placeholder="Write follow-up notes..."
                                    type="text"
                                    value={noteDrafts[lead.id] ?? ""}
                                  />
                                  <button
                                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A5BD7] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#084BB3] disabled:opacity-50"
                                    disabled={!canEdit}
                                    onClick={() =>
                                      updateLead(lead.id, { notes: noteDrafts[lead.id] ?? "" })
                                    }
                                    type="button"
                                  >
                                    <Save className="h-3.5 w-3.5" />
                                    Save
                                  </button>
                                </div>
                              </div>
                            </div>
                          </td>
                        </tr>
                      ) : null}
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
