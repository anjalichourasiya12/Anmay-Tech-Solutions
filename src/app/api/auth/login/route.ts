import bcrypt from "bcryptjs";
import type { RowDataPacket } from "mysql2/promise";
import { NextResponse } from "next/server";
import { createSessionToken, SESSION_COOKIE_NAME } from "@/lib/auth";
import { query } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    }

    const rows = await query<RowDataPacket[]>(
      `SELECT u.id, u.name, u.email, u.password_hash, u.is_active,
              COALESCE(GROUP_CONCAT(r.name ORDER BY r.id SEPARATOR ','), '') AS role_names
       FROM users u
       LEFT JOIN user_roles ur ON ur.user_id = u.id
       LEFT JOIN roles r ON r.id = ur.role_id
       WHERE u.email = ?
       GROUP BY u.id, u.name, u.email, u.password_hash, u.is_active
       LIMIT 1`,
      [email],
    );

    const user = rows[0];
    if (!user) {
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }

    if (!user.is_active) {
      return NextResponse.json({ error: "This account is inactive." }, { status: 403 });
    }

    const valid = await bcrypt.compare(password, String(user.password_hash));
    if (!valid) {
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }

    const roles = String(user.role_names || "")
      .split(",")
      .map((r) => r.trim())
      .filter(Boolean);

    const sessionUser = {
      id: Number(user.id),
      name: String(user.name),
      email: String(user.email),
      roles,
    };

    const token = await createSessionToken(sessionUser);
    const response = NextResponse.json({ ok: true, user: sessionUser });

    response.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (err) {
    console.error("POST /api/auth/login error:", err);
    return NextResponse.json({ error: "Login failed. Check database connection." }, { status: 500 });
  }
}
