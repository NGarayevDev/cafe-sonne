import { NextRequest, NextResponse } from "next/server";
import { getAdminClient } from "@/lib/admin-auth";

export async function GET(req: NextRequest) {
  try {
    const db = getAdminClient();
    const limit = req.nextUrl.searchParams.get("limit");
    let query = db.from("reservations").select("*").order("created_at", { ascending: false });
    if (limit) query = query.limit(parseInt(limit));
    const { data, error } = await query;
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ data });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
