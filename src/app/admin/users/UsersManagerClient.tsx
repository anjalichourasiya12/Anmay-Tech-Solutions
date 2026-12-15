"use client";

import { Plus, Shield, Trash2, UserPlus } from "lucide-react";
import { useState } from "react";

export type RoleItem = {
  id: number;
  name: string;
  description: string | null;
};

export type UserRow = {
  id: number;
  name: string;
  email: string;
  is_active: boolean;
  role_ids: number[];
  role_names: string[];
  created_at: string;
};

export function UsersManagerClient({
  initialUsers,
  roles,
  currentUserId,
}: {
  initialUsers: UserRow[];
  roles: RoleItem[];
  currentUserId: number;
}) {
  const [users, setUsers] = useState<UserRow[]>(initialUsers);
  const [feedback, setFeedback] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role_ids: roles[0] ? [roles[0].id] : ([] as number[]),
  });
  const [creating, setCreating] = useState(false);

  const toggleNewUserRole = (roleId: number) => {
    setForm((prev) => ({
      ...prev,
      role_ids: prev.role_ids.includes(roleId)
        ? prev.role_ids.filter((id) => id !== roleId)
        : [...prev.role_ids, roleId],
    }));
  };

  const createUser = async (event: React.FormEvent) => {
    event.preventDefault();
    setFeedback("");
    setCreating(true);

    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback(data.error || "Failed to create user.");
      } else {
        const refreshed = await fetch("/api/admin/users");
        const refreshedData = await refreshed.json();
        if (refreshedData.users) {
          setUsers(
            refreshedData.users.map((u: Record<string, unknown>) => ({
              id: Number(u.id),
              name: String(u.name),
              email: String(u.email),
              is_active: Boolean(u.is_active),
              role_ids: String(u.role_ids || "")
                .split(",")
                .filter(Boolean)
                .map(Number),
              role_names: String(u.role_names || "")
                .split(",")
                .filter(Boolean),
              created_at: String(u.created_at),
            })),
          );
        }
        setForm({
          name: "",
          email: "",
          password: "",
          role_ids: roles[0] ? [roles[0].id] : [],
        });
        setFeedback("User created successfully.");
      }
    } finally {
      setCreating(false);
    }
  };

  const toggleUserRole = async (user: UserRow, roleId: number) => {
    setFeedback("");
    const nextRoleIds = user.role_ids.includes(roleId)
      ? user.role_ids.filter((id) => id !== roleId)
      : [...user.role_ids, roleId];

    const res = await fetch(`/api/admin/users/${user.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role_ids: nextRoleIds }),
    });

    if (res.ok) {
      const nextRoleNames = roles
        .filter((r) => nextRoleIds.includes(r.id))
        .map((r) => r.name);
      setUsers((prev) =>
        prev.map((u) =>
          u.id === user.id ? { ...u, role_ids: nextRoleIds, role_names: nextRoleNames } : u,
        ),
      );
      setFeedback("User roles updated.");
    } else {
      const data = await res.json();
      setFeedback(data.error || "Failed to update roles.");
    }
  };

  const toggleActive = async (user: UserRow) => {
    setFeedback("");
    const nextActive = !user.is_active;
    const res = await fetch(`/api/admin/users/${user.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_active: nextActive }),
    });
    if (res.ok) {
      setUsers((prev) =>
        prev.map((u) => (u.id === user.id ? { ...u, is_active: nextActive } : u)),
      );
      setFeedback("User status updated.");
    }
  };

  const deleteUser = async (id: number) => {
    if (!confirm("Delete this user permanently?")) return;
    setFeedback("");
    const res = await fetch(`/api/admin/users/${id}`, { method: "DELETE" });
    if (res.ok) {
      setUsers((prev) => prev.filter((u) => u.id !== id));
      setFeedback("User deleted.");
    } else {
      const data = await res.json();
      setFeedback(data.error || "Delete failed.");
    }
  };

  return (
    <div className="space-y-6">
      <form
        className="rounded-[22px] border border-[#E2E8F0] bg-white p-6 shadow-[0_6px_22px_rgba(15,23,42,0.04)]"
        onSubmit={createUser}
      >
        <div className="flex items-center gap-2.5">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-[#EFF6FF] text-[#0A5BD7]">
            <UserPlus className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-base font-black text-[#07142B]">Add New User</h2>
            <p className="text-xs text-[#64748B]">Create an account and assign `user_roles`.</p>
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <input
            className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm outline-none focus:border-[#0A5BD7] focus:bg-white"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Full Name *"
            required
            type="text"
            value={form.name}
          />
          <input
            className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm outline-none focus:border-[#0A5BD7] focus:bg-white"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="Email Address *"
            required
            type="email"
            value={form.email}
          />
          <input
            className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm outline-none focus:border-[#0A5BD7] focus:bg-white"
            minLength={6}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder="Password (min 6 chars) *"
            required
            type="password"
            value={form.password}
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#F1F5F9] pt-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-bold uppercase text-[#64748B]">Assign Roles:</span>
            {roles.map((role) => {
              const checked = form.role_ids.includes(role.id);
              return (
                <label
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-bold ${
                    checked
                      ? "border-[#0A5BD7] bg-[#EFF6FF] text-[#0A5BD7]"
                      : "border-[#CBD5E1] bg-[#F8FAFC] text-[#475569]"
                  }`}
                  key={role.id}
                >
                  <input
                    checked={checked}
                    className="accent-[#0A5BD7]"
                    onChange={() => toggleNewUserRole(role.id)}
                    type="checkbox"
                  />
                  {role.name}
                </label>
              );
            })}
          </div>

          <button
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0A5BD7] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#084BB3] disabled:opacity-60"
            disabled={creating}
            type="submit"
          >
            <Plus className="h-4 w-4" />
            {creating ? "Creating..." : "Create User"}
          </button>
        </div>
      </form>

      {feedback ? (
        <div className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs font-bold text-[#0A5BD7]">
          {feedback}
        </div>
      ) : null}

      <div className="space-y-3">
        {users.map((user) => (
          <article
            className="rounded-[20px] border border-[#E2E8F0] bg-white p-5 shadow-[0_6px_22px_rgba(15,23,42,0.04)]"
            key={user.id}
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#07142B] text-sm font-black text-white">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-black text-[#07142B]">{user.name}</h3>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                        user.is_active
                          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                          : "border-slate-200 bg-slate-100 text-slate-600"
                      }`}
                    >
                      {user.is_active ? "Active" : "Inactive"}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-[#64748B]">{user.email}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  className="rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-1.5 text-xs font-bold text-[#334155] hover:border-[#0A5BD7] hover:text-[#0A5BD7]"
                  onClick={() => toggleActive(user)}
                  type="button"
                >
                  {user.is_active ? "Deactivate" : "Activate"}
                </button>
                {user.id !== currentUserId ? (
                  <button
                    className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-bold text-red-700 hover:bg-red-100"
                    onClick={() => deleteUser(user.id)}
                    type="button"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                ) : null}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#F1F5F9] pt-3.5">
              <span className="mr-1 inline-flex items-center gap-1 text-xs font-bold uppercase text-[#64748B]">
                <Shield className="h-3.5 w-3.5" />
                Roles:
              </span>
              {roles.map((role) => {
                const checked = user.role_ids.includes(role.id);
                return (
                  <label
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-bold ${
                      checked
                        ? "border-[#0A5BD7] bg-[#EFF6FF] text-[#0A5BD7]"
                        : "border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]"
                    }`}
                    key={role.id}
                  >
                    <input
                      checked={checked}
                      className="accent-[#0A5BD7]"
                      onChange={() => toggleUserRole(user, role.id)}
                      type="checkbox"
                    />
                    {role.name}
                  </label>
                );
              })}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
