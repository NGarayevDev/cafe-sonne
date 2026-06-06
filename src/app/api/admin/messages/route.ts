import { NextResponse } from "next/server";
import { getAdminClient } from "@/lib/admin-auth";

export async function GET() {
  try {
    const db = getAdminClient();
    const { data, error } = await db.from("contact_messages").select("*").order("created_at", { ascending: false });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ data });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
