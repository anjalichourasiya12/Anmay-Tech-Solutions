"use client";

import { Plus, Shield, Trash2 } from "lucide-react";
import { useState } from "react";

export type RoleRow = {
  id: number;
  name: string;
  description: string | null;
  user_count: number;
};

export function RolesManagerClient({ initialRoles }: { initialRoles: RoleRow[] }) {
  const [roles, setRoles] = useState<RoleRow[]>(initialRoles);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [feedback, setFeedback] = useState("");
  const [creating, setCreating] = useState(false);

  const createRole = async (event: React.FormEvent) => {
    event.preventDefault();
    setFeedback("");
    setCreating(true);

    try {
      const res = await fetch("/api/admin/roles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, description }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback(data.error || "Failed to create role.");
      } else {
        const refreshed = await fetch("/api/admin/roles");
        const refreshedData = await refreshed.json();
        if (refreshedData.roles) {
          setRoles(
            refreshedData.roles.map((r: Record<string, unknown>) => ({
              id: Number(r.id),
              name: String(r.name),
              description: r.description ? String(r.description) : null,
              user_count: Number(r.user_count || 0),
            })),
          );
        }
        setName("");
        setDescription("");
        setFeedback("Role created.");
      }
    } finally {
      setCreating(false);
    }
  };

  const deleteRole = async (id: number) => {
    if (!confirm("Delete this role? Assigned user_roles for this role will also be removed.")) return;
    setFeedback("");
    const res = await fetch(`/api/admin/roles/${id}`, { method: "DELETE" });
    if (res.ok) {
      setRoles((prev) => prev.filter((r) => r.id !== id));
      setFeedback("Role deleted.");
    } else {
      const data = await res.json();
      setFeedback(data.error || "Delete failed.");
    }
  };

  return (
    <div className="space-y-6">
      <form
        className="rounded-[22px] border border-[#E2E8F0] bg-white p-6 shadow-[0_6px_22px_rgba(15,23,42,0.04)]"
        onSubmit={createRole}
      >
        <div className="flex items-center gap-2.5">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-[#EFF6FF] text-[#0A5BD7]">
            <Shield className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-base font-black text-[#07142B]">Create New Role</h2>
            <p className="text-xs text-[#64748B]">Define permissions for team members.</p>
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-[240px_1fr_auto]">
          <input
            className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm outline-none focus:border-[#0A5BD7] focus:bg-white"
            onChange={(e) => setName(e.target.value)}
            placeholder="Role name (e.g. support)"
            required
            type="text"
            value={name}
          />
          <input
            className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm outline-none focus:border-[#0A5BD7] focus:bg-white"
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description (optional)"
            type="text"
            value={description}
          />
          <button
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0A5BD7] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#084BB3] disabled:opacity-60"
            disabled={creating}
            type="submit"
          >
            <Plus className="h-4 w-4" />
            {creating ? "Adding..." : "Add Role"}
          </button>
        </div>
      </form>

      {feedback ? (
        <div className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs font-bold text-[#0A5BD7]">
          {feedback}
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        {roles.map((role) => (
          <article
            className="flex items-start justify-between gap-4 rounded-[20px] border border-[#E2E8F0] bg-white p-5 shadow-[0_6px_22px_rgba(15,23,42,0.04)]"
            key={role.id}
          >
            <div className="flex items-start gap-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#07142B] text-white">
                <Shield className="h-4 w-4" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-black text-[#07142B]">{role.name}</h3>
                  <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-[#0A5BD7]">
                    {role.user_count} {role.user_count === 1 ? "user" : "users"}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#64748B]">
                  {role.description || "No description provided"}
                </p>
              </div>
            </div>

            <button
              className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-bold text-red-700 hover:bg-red-100"
              onClick={() => deleteRole(role.id)}
              type="button"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}
