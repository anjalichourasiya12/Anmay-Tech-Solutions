import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import type { RowDataPacket } from "mysql2/promise";
import { query } from "@/lib/db";

export const SESSION_COOKIE_NAME = "anmay_admin_session";

export type SessionUser = {
  id: number;
  name: string;
  email: string;
  roles: string[];
};

function getAuthSecret(): Uint8Array {
  const secret = process.env.AUTH_SECRET || "anmay-tech-dev-secret-change-in-prod";
  return new TextEncoder().encode(secret);
}

export async function createSessionToken(user: SessionUser): Promise<string> {
  return new SignJWT({
    sub: String(user.id),
    name: user.name,
    email: user.email,
    roles: user.roles,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getAuthSecret());
}

export async function verifySessionToken(token: string): Promise<SessionUser | null> {
  try {
    const { payload } = await jwtVerify(token, getAuthSecret());
    const id = Number(payload.sub);

    if (!Number.isInteger(id) || id <= 0) {
      return null;
    }

    return {
      id,
      name: String(payload.name || ""),
      email: String(payload.email || ""),
      roles: Array.isArray(payload.roles) ? payload.roles.map(String) : [],
    };
  } catch {
    return null;
  }
}

export async function getCurrentAdmin(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (!token) {
    return null;
  }

  const parsed = await verifySessionToken(token);
  if (!parsed) {
    return null;
  }

  try {
    const rows = await query<RowDataPacket[]>(
      `SELECT u.id, u.name, u.email, u.is_active,
              COALESCE(GROUP_CONCAT(r.name ORDER BY r.id SEPARATOR ','), '') AS role_names
       FROM users u
       LEFT JOIN user_roles ur ON ur.user_id = u.id
       LEFT JOIN roles r ON r.id = ur.role_id
       WHERE u.id = ?
       GROUP BY u.id, u.name, u.email, u.is_active
       LIMIT 1`,
      [parsed.id],
    );

    const user = rows[0];
    if (!user || !user.is_active) {
      return null;
    }

    const roles = String(user.role_names || "")
      .split(",")
      .map((r) => r.trim())
      .filter(Boolean);

    return {
      id: Number(user.id),
      name: String(user.name),
      email: String(user.email),
      roles,
    };
  } catch {
    return null;
  }
}

export function hasAdminRole(user: SessionUser | null, allowedRoles: string[]): boolean {
  if (!user) {
    return false;
  }
  return user.roles.some((role) => allowedRoles.includes(role));
}
