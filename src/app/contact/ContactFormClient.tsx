"use client";

import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { useState } from "react";

const serviceOptions = [
  "Custom Website Development",
  "Mobile App Development",
  "AI Automation Solutions",
  "Desktop Application Development",
  "Cloud Solutions & DevOps",
  "Digital Marketing & Growth",
  "CRM / Custom Software",
  "General Inquiry / Other",
];

const budgetOptions = [
  "Under ₹25,000 / $300",
  "₹25,000 - ₹75,000 / $300 - $900",
  "₹75,000 - ₹2,00,000 / $900 - $2,500",
  "₹2,00,000+ / $2,500+",
  "Let's Discuss",
];

export function ContactFormClient() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: serviceOptions[0],
    budget: budgetOptions[4],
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
        setError(data.error || "Unable to send your inquiry.");
      } else {
        setSuccess(data.message || "Thank you! Your inquiry has been saved.");
        setForm({
          name: "",
          email: "",
          phone: "",
          company: "",
          service: serviceOptions[0],
          budget: budgetOptions[4],
          subject: "",
          message: "",
        });
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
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
          Contact &amp; Project Inquiry
        </span>
        <h2 className="mt-3 text-2xl font-black text-[#07142B]">Tell us how we can help</h2>
        <p className="mt-1 text-sm text-[#475569]">
          Share your project requirements or questions and our team will reach out within 24 hours.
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
            Full Name *
          </span>
          <input
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#07142B] outline-none focus:border-[#0A5BD7] focus:bg-white"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your full name"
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
            placeholder="you@company.com"
            required
            type="email"
            value={form.email}
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#334155]">
            Phone / WhatsApp *
          </span>
          <input
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#07142B] outline-none focus:border-[#0A5BD7] focus:bg-white"
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 98765 43210"
            required
            type="tel"
            value={form.phone}
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#334155]">
            Company / Business
          </span>
          <input
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#07142B] outline-none focus:border-[#0A5BD7] focus:bg-white"
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            placeholder="Optional"
            type="text"
            value={form.company}
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#334155]">
            Service Needed
          </span>
          <select
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#07142B] outline-none focus:border-[#0A5BD7] focus:bg-white"
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            value={form.service}
          >
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#334155]">
            Estimated Budget
          </span>
          <select
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#07142B] outline-none focus:border-[#0A5BD7] focus:bg-white"
            onChange={(e) => setForm({ ...form, budget: e.target.value })}
            value={form.budget}
          >
            {budgetOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="mt-4 block">
        <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#334155]">
          Subject
        </span>
        <input
          className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#07142B] outline-none focus:border-[#0A5BD7] focus:bg-white"
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
          placeholder="Brief title for your inquiry (optional)"
          type="text"
          value={form.subject}
        />
      </label>

      <label className="mt-4 block">
        <span className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#334155]">
          Project Details / Message *
        </span>
        <textarea
          className="min-h-[120px] w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#07142B] outline-none focus:border-[#0A5BD7] focus:bg-white"
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Describe your project goals, timeline, or question..."
          required
          value={form.message}
        />
      </label>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-[#64748B]">We typically respond within 24 hours.</p>
        <button
          className="inline-flex items-center gap-2 rounded-xl bg-[#0A5BD7] px-6 py-3 text-sm font-extrabold text-white hover:bg-[#084BB3] disabled:opacity-60"
          disabled={submitting}
          type="submit"
        >
          {submitting ? "Sending..." : "Send Inquiry"}
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
