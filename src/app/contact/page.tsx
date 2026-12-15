import { Mail, MapPin, PhoneCall } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/app/components/SiteHeader";
import { ContactFormClient } from "@/app/contact/ContactFormClient";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact TechSpiderHunter for custom software development, AI automation, partnerships, or technical support.",
  keywords: [
    "Contact TechSpiderHunter",
    "Software Development Support",
    "TechSpiderHunter Email",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Us | TechSpiderHunter",
    description:
      "Reach out to TechSpiderHunter for questions, support, or general inquiries.",
    url: "/contact",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <main className="page-shell min-h-svh bg-[#F6F8FC] text-[#07142B]">
      <SiteHeader />

      <section className="mx-auto max-w-[1460px] px-6 py-12 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
          <div className="rounded-[24px] border border-[#DCE6F7] bg-white p-7 shadow-[0_20px_50px_rgba(15,23,42,0.06)] sm:p-9">
            <span className="inline-flex rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#0A5BD7]">
              TechSpiderHunter
            </span>
            <h1 className="mt-4 text-3xl font-black leading-tight text-[#07142B] sm:text-4xl">
              Get in touch with our team.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              We&apos;re here to answer your questions about software development, AI automation, partnerships, or ongoing support.
            </p>

            <div className="mt-7 space-y-3">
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

              <a
                className="flex items-center gap-3.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 hover:border-[#0A5BD7]"
                href="tel:+918305546538"
              >
                <PhoneCall className="h-5 w-5 text-[#0A5BD7]" />
                <div>
                  <span className="block text-xs font-bold uppercase text-[#64748B]">Phone</span>
                  <strong className="text-sm font-extrabold text-[#07142B]">+91 83055 46538</strong>
                </div>
              </a>

              <div className="flex items-center gap-3.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <MapPin className="h-5 w-5 text-[#0A5BD7]" />
                <div>
                  <span className="block text-xs font-bold uppercase text-[#64748B]">Location</span>
                  <strong className="text-sm font-extrabold text-[#07142B]">India · Global Remote Delivery</strong>
                </div>
              </div>
            </div>

            <div className="mt-7 flex items-center justify-between border-t border-[#E2E8F0] pt-5 text-xs font-semibold text-[#475569]">
              <span>Looking for a project quote?</span>
              <Link className="font-bold text-[#0A5BD7] hover:underline" href="/lead">
                Open Lead Form →
              </Link>
            </div>
          </div>

          <ContactFormClient />
        </div>
      </section>
    </main>
  );
}
