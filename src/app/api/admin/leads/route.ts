import type { RowDataPacket } from "mysql2/promise";
import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth";
import { query } from "@/lib/db";

export async function GET(request: Request) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const status = String(searchParams.get("status") || "").trim();
  const q = String(searchParams.get("q") || "").trim();

  const conditions: string[] = [];
  const params: unknown[] = [];

  if (status && status !== "all") {
    conditions.push("l.status = ?");
    params.push(status);
  }

  if (q) {
    conditions.push("(l.name LIKE ? OR l.email LIKE ? OR l.phone LIKE ? OR l.company LIKE ? OR l.service LIKE ?)");
    const like = `%${q}%`;
    params.push(like, like, like, like, like);
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  const leads = await query<RowDataPacket[]>(
    `SELECT l.*, u.name AS assigned_user_name
     FROM leads l
     LEFT JOIN users u ON u.id = l.assigned_to
     ${whereClause}
     ORDER BY l.created_at DESC`,
    params,
  );

  return NextResponse.json({ leads });
}
