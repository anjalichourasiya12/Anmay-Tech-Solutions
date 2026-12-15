"use client";

import {
  ExternalLink,
  LayoutDashboard,
  LogOut,
  type LucideIcon,
  Mail,
  Menu,
  Shield,
  Sparkles,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import type { SessionUser } from "@/lib/auth";

type NavGroup = {
  label: string;
  items: {
    href: string;
    label: string;
    icon: LucideIcon;
    adminOnly?: boolean;
  }[];
};

const navGroups: NavGroup[] = [
  {
    label: "Overview",
    items: [{ href: "/admin", label: "Dashboard", icon: LayoutDashboard }],
  },
  {
    label: "CRM & Inquiries",
    items: [
      { href: "/admin/leads", label: "Leads Pipeline", icon: Sparkles },
      { href: "/admin/contacts", label: "Contact Messages", icon: Mail },
    ],
  },
  {
    label: "Access Control",
    items: [
      { href: "/admin/users", label: "Users & Roles", icon: Users, adminOnly: true },
      { href: "/admin/roles", label: "Role Definitions", icon: Shield, adminOnly: true },
    ],
  },
];

export function AdminShell({
  user,
  title,
  subtitle,
  children,
}: {
  user: SessionUser;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const isAdmin = user.roles.some((r) => r === "super_admin" || r === "admin");

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const sidebarContent = (
    <div className="flex min-h-full flex-col justify-between p-5">
      <div>
        <div className="border-b border-white/10 pb-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center rounded-md bg-[#0A5BD7]/30 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#93C5FD]">
              Admin Console
            </span>
            <button
              aria-label="Close menu"
              className="rounded-lg p-1 text-slate-300 hover:bg-white/10 lg:hidden"
              onClick={() => setMobileNavOpen(false)}
              type="button"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <h2 className="mt-2.5 text-lg font-black tracking-tight text-white">TechSpiderHunter</h2>
         </div>

        <nav className="mt-5 space-y-5">
          {navGroups.map((group) => {
            const visibleItems = group.items.filter((item) => !item.adminOnly || isAdmin);
            if (visibleItems.length === 0) return null;

            return (
              <div key={group.label}>
                <p className="mb-1.5 px-3 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  {group.label}
                </p>
                <div className="space-y-1">
                  {visibleItems.map((item) => {
                    const active = pathname === item.href;
                    return (
                      <Link
                        className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold ${
                          active
                            ? "bg-[#0A5BD7] text-white"
                            : "text-slate-300 hover:bg-white/10 hover:text-white"
                        }`}
                        href={item.href}
                        key={item.href}
                        onClick={() => setMobileNavOpen(false)}
                      >
                        <item.icon className="h-4 w-4 shrink-0" />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </nav>
      </div>

      <div className="mt-6 border-t border-white/10 pt-4">
        <div className="mb-3 flex items-center gap-2.5 rounded-xl bg-white/5 p-2.5">
          <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#C99317] text-white">
            <UserCheck className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-extrabold text-white">{user.name}</p>
            <p className="truncate text-[11px] text-slate-400">
              {user.roles.join(", ") || "viewer"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Link
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-2 text-xs font-bold text-slate-200 hover:bg-white/10"
            href="/"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Website
          </Link>
          <button
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-red-400/30 bg-red-500/15 px-2.5 py-2 text-xs font-bold text-red-200 hover:bg-red-500/25"
            onClick={handleLogout}
            type="button"
          >
            <LogOut className="h-3.5 w-3.5" />
            Logout
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-svh bg-[#F4F7FB] text-[#07142B]">
      <aside className="hidden w-[260px] shrink-0 bg-[#07142B] text-white lg:sticky lg:top-0 lg:block lg:h-svh lg:overflow-y-auto">
        {sidebarContent}
      </aside>

      {mobileNavOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="h-full w-[260px] overflow-y-auto bg-[#07142B] text-white shadow-2xl">
            {sidebarContent}
          </div>
          <button
            aria-label="Close navigation overlay"
            className="flex-1 bg-slate-950/50"
            onClick={() => setMobileNavOpen(false)}
            type="button"
          />
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E8F0] bg-white px-6 py-4">
          <div className="flex items-center gap-3">
            <button
              aria-label="Open navigation menu"
              className="grid h-9 w-9 place-items-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#07142B] lg:hidden"
              onClick={() => setMobileNavOpen(true)}
              type="button"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-xl font-black tracking-tight text-[#07142B]">{title}</h1>
              {subtitle ? <p className="text-xs text-[#64748B]">{subtitle}</p> : null}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-1.5 text-xs font-bold text-[#334155] hover:border-[#0A5BD7] hover:text-[#0A5BD7]"
              href="/lead"
              target="_blank"
            >
              Lead Form
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <Link
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-1.5 text-xs font-bold text-[#334155] hover:border-[#0A5BD7] hover:text-[#0A5BD7]"
              href="/contact"
              target="_blank"
            >
              Contact Form
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-100"
              onClick={handleLogout}
              type="button"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1440px] flex-1 p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
