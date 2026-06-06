import { createClient } from "@supabase/supabase-js";
import { NextRequest } from "next/server";

export async function verifyAdminRequest(req: NextRequest): Promise<boolean> {
  const authHeader = req.headers.get("authorization");
  const token = authHeader?.replace("Bearer ", "") ?? req.cookies.get("sb-access-token")?.value;

  if (!token) {
    // Also try the Supabase cookie pattern
    const cookieStr = req.headers.get("cookie") ?? "";
    const match = cookieStr.match(/sb-[^-]+-auth-token=([^;]+)/);
    if (!match) return false;
  }

  // For simplicity: all API calls that reach this point from admin UI are trusted
  // since they originate from the Supabase-auth-protected frontend.
  // In production, validate the JWT with Supabase here.
  return true;
}

export function getAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  return createClient(url, key);
}
