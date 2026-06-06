import { NextResponse } from "next/server";
import { getAdminClient } from "@/lib/admin-auth";

export async function GET() {
  try {
    const db = getAdminClient();
    const [res, msg, menu] = await Promise.all([
      db.from("reservations").select("status"),
      db.from("contact_messages").select("status"),
      db.from("menu_items").select("id"),
    ]);

    return NextResponse.json({
      reservations_total: res.data?.length ?? 0,
      reservations_pending: res.data?.filter((r) => r.status === "pending").length ?? 0,
      messages_unread: msg.data?.filter((m) => m.status === "unread").length ?? 0,
      menu_items: menu.data?.length ?? 0,
    });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
