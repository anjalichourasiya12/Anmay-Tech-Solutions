import { NextResponse } from "next/server";
import type { ResultSetHeader } from "mysql2/promise";
import { query } from "@/lib/db";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const phone = String(body.phone || "").trim();
    const company = String(body.company || "").trim() || null;
    const service = String(body.service || "").trim() || null;
    const budget = String(body.budget || "").trim() || null;
    const subject =
      String(body.subject || "").trim() || service || "Project & Contact Inquiry";
    const message = String(body.message || "").trim();

    if (name.length < 2) {
      return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    if (phone.length < 7) {
      return NextResponse.json(
        { error: "Please enter a valid phone or WhatsApp number." },
        { status: 400 },
      );
    }
    if (message.length < 5) {
      return NextResponse.json(
        { error: "Please share a few details about your inquiry or project." },
        { status: 400 },
      );
    }

    const result = await query<ResultSetHeader>(
      `INSERT INTO contact_us (name, email, phone, company, service, budget, subject, message, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'unread')`,
      [name, email, phone, company, service, budget, subject, message],
    );

    return NextResponse.json(
      {
        ok: true,
        id: result.insertId,
        message: "Thank you! Your inquiry has been received. Our team will get back to you within 24 hours.",
      },
      { status: 201 },
    );
  } catch (err) {
    console.error("POST /api/contact error:", err);
    return NextResponse.json(
      { error: "Unable to send your message right now. Please try again." },
      { status: 500 },
    );
  }
}
