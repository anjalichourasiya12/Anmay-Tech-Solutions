"use client";

import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export function ContactFormClient() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Unable to send your message.");
      } else {
        setSuccess(data.message || "Message received! Thank you for contacting us.");
        setForm({ name: "", email: "", phone: "", subject: "", message: "" });
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      className="rounded-[24px] border border-[#DCE6F7] bg-white p-6 shadow-[0_24px_60px_rgba(15,23,42,0.08)] sm:p-8"
      onSubmit={handleSubmit}
    >
      <div className="mb-6">
        <span className="inline-flex rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#0A5BD7]">
          Contact Us
        </span>
        <h2 className="mt-3 text-2xl font-black text-[#07142B]">Send us a message</h2>
        <p className="mt-1 text-sm text-[#475569]">
          Have a question, partnership idea, or support request? Write to us below.
        </p>
      </div>

      {error ? (
        <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
          {error}
        </div>
      ) : null}

      {success ? (
        <div className="mb-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <span>{success}</span>
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#334155]">
            Your Name *
          </span>
          <input
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#07142B] outline-none focus:border-[#0A5BD7] focus:bg-white"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Full name"
            required
            type="text"
            value={form.name}
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#334155]">
            Email Address *
          </span>
          <input
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#07142B] outline-none focus:border-[#0A5BD7] focus:bg-white"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
            required
            type="email"
            value={form.email}
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#334155]">
            Phone Number
          </span>
          <input
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#07142B] outline-none focus:border-[#0A5BD7] focus:bg-white"
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="Optional"
            type="tel"
            value={form.phone}
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#334155]">
            Subject *
          </span>
          <input
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#07142B] outline-none focus:border-[#0A5BD7] focus:bg-white"
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            placeholder="How can we help?"
            required
            type="text"
            value={form.subject}
          />
        </label>
      </div>

      <label className="mt-4 block">
        <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#334155]">
          Message *
        </span>
        <textarea
          className="min-h-[130px] w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#07142B] outline-none focus:border-[#0A5BD7] focus:bg-white"
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Write your message here..."
          required
          value={form.message}
        />
      </label>

      <div className="mt-6 flex justify-end">
        <button
          className="inline-flex items-center gap-2 rounded-xl bg-[#0A5BD7] px-6 py-3 text-sm font-extrabold text-white hover:bg-[#084BB3] disabled:opacity-60"
          disabled={submitting}
          type="submit"
        >
          {submitting ? "Sending..." : "Send Message"}
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
