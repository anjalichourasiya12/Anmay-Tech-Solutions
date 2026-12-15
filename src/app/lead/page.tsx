import { Mail, MessageCircle, PhoneCall, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/app/components/SiteHeader";
import { LeadFormClient } from "@/app/lead/LeadFormClient";

export const metadata: Metadata = {
  title: "Start a Project | Lead Inquiry",
  description:
    "Submit your software, website, mobile app, CRM, or AI automation project inquiry to TechSpiderHunter for a free consultation and custom quote.",
  keywords: [
    "Software Project Quote",
    "Hire Web Developers",
    "Mobile App Development Quote",
    "AI Automation Consultation",
    "TechSpiderHunter Lead Form",
  ],
  alternates: {
    canonical: "/lead",
  },
  openGraph: {
    title: "Start a Project | TechSpiderHunter",
    description:
      "Request a free consultation and custom quote for web, mobile app, CRM, or AI automation development.",
    url: "/lead",
    type: "website",
  },
};

export default function LeadPage() {
  return (
    <main className="page-shell min-h-svh bg-[#F6F8FC] text-[#07142B]">
      <SiteHeader />

      <section className="mx-auto max-w-[1460px] px-6 py-12 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
          <div className="rounded-[24px] border border-[#DCE6F7] bg-white p-7 shadow-[0_20px_50px_rgba(15,23,42,0.06)] sm:p-9">
            <span className="inline-flex rounded-full bg-[#FEF3C7] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#92400E]">
              Get Started Today
            </span>
            <h1 className="mt-4 text-3xl font-black leading-tight text-[#07142B] sm:text-4xl">
              Let&apos;s build your next digital product together.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              Whether you need a custom web platform, mobile application, CRM, or AI automation workflow, share your goals and our team will prepare a tailored plan.
            </p>

            <div className="mt-7 space-y-3">
              <a
                className="flex items-center gap-3.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 hover:border-[#0A5BD7]"
                href="https://wa.me/918305546538"
                rel="noreferrer"
                target="_blank"
              >
                <MessageCircle className="h-5 w-5 text-[#0A5BD7]" />
                <div>
                  <span className="block text-xs font-bold uppercase text-[#64748B]">WhatsApp</span>
                  <strong className="text-sm font-extrabold text-[#07142B]">+91 83055 46538</strong>
                </div>
              </a>

              <a
                className="flex items-center gap-3.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 hover:border-[#0A5BD7]"
                href="tel:+918305546538"
              >
                <PhoneCall className="h-5 w-5 text-[#0A5BD7]" />
                <div>
                  <span className="block text-xs font-bold uppercase text-[#64748B]">Call</span>
                  <strong className="text-sm font-extrabold text-[#07142B]">+91 83055 46538</strong>
                </div>
              </a>

              <a
                className="flex items-center gap-3.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 hover:border-[#0A5BD7]"
                href="mailto:techmayank75@gmail.com"
              >
                <Mail className="h-5 w-5 text-[#0A5BD7]" />
                <div>
                  <span className="block text-xs font-bold uppercase text-[#64748B]">Email</span>
                  <strong className="text-sm font-extrabold text-[#07142B]">techmayank75@gmail.com</strong>
                </div>
              </a>
            </div>

            <div className="mt-7 flex items-center justify-between border-t border-[#E2E8F0] pt-5 text-xs font-semibold text-[#475569]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#0A5BD7]" />
                100% Confidential Consultation
              </span>
              <Link className="font-bold text-[#0A5BD7] hover:underline" href="/contact">
                General Contact Form
              </Link>
            </div>
          </div>

          <LeadFormClient />
        </div>
      </section>
    </main>
  );
}
