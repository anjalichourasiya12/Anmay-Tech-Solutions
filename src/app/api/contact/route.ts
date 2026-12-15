import { NextResponse } from "next/server";
import type { ResultSetHeader } from "mysql2/promise";
import { query } from "@/lib/db";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const phone = String(body.phone || "").trim() || null;
    const subject = String(body.subject || "").trim();
    const message = String(body.message || "").trim();

    if (name.length < 2) {
      return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    if (subject.length < 2) {
      return NextResponse.json({ error: "Please enter a subject." }, { status: 400 });
    }
    if (message.length < 5) {
      return NextResponse.json({ error: "Please enter your message." }, { status: 400 });
    }

    const result = await query<ResultSetHeader>(
      `INSERT INTO contact_us (name, email, phone, subject, message, status)
       VALUES (?, ?, ?, ?, ?, 'unread')`,
      [name, email, phone, subject, message],
    );

    return NextResponse.json(
      { ok: true, id: result.insertId, message: "Message received! Our team will get back to you shortly." },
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
