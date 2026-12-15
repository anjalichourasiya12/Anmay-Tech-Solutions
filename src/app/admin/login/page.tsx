"use client";

import { ArrowUpRight, Lock, Mail, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Invalid credentials.");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="grid min-h-svh place-items-center bg-[#F1F5F9] px-4 py-10 text-[#07142B]">
      <div className="w-full max-w-[440px] rounded-[24px] border border-[#DCE6F7] bg-white p-8 shadow-[0_24px_60px_rgba(15,23,42,0.08)] sm:p-9">
        <div className="mb-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#0A5BD7]">
            <ShieldCheck className="h-3.5 w-3.5" />
            TechSpiderHunter
          </span>
          <h1 className="mt-3 text-2xl font-black text-[#07142B]">Sign In</h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Enter your credentials to continue.
          </p>
        </div>

        {error ? (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
            {error}
          </div>
        ) : null}

        <form className="space-y-4" onSubmit={handleSubmit}>
          <label className="block">
            <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#334155]">
              Email Address
            </span>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
              <input
                className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] py-2.5 pl-10 pr-3.5 text-sm text-[#07142B] outline-none focus:border-[#0A5BD7] focus:bg-white"
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@gmail.com"
                required
                type="email"
                value={email}
              />
            </div>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#334155]">
              Password
            </span>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
              <input
                className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] py-2.5 pl-10 pr-3.5 text-sm text-[#07142B] outline-none focus:border-[#0A5BD7] focus:bg-white"
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                type="password"
                value={password}
              />
            </div>
          </label>

          <button
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0A5BD7] px-5 py-3 text-sm font-extrabold text-white hover:bg-[#084BB3] disabled:opacity-60"
            disabled={submitting}
            type="submit"
          >
            {submitting ? "Signing in..." : "Sign In to Dashboard"}
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-6 border-t border-[#E2E8F0] pt-4 text-center">
          <Link className="text-xs font-bold text-[#0A5BD7] hover:underline" href="/">
            ← Back to Website
          </Link>
        </div>
      </div>
    </main>
  );
}
