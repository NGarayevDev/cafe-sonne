import { createClient, SupabaseClient } from "@supabase/supabase-js";

let _client: SupabaseClient | null = null;

export function createBrowserClient(): SupabaseClient {
  if (_client) return _client;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || url.startsWith("your_") || !key || key.startsWith("your_")) {
    throw new Error("Supabase credentials not configured. Please fill in .env.local");
  }
  _client = createClient(url, key);
  return _client;
}
