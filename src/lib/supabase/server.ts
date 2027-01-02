import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import { SUPABASE_ANON_KEY, SUPABASE_URL, supabaseConfigured } from "./config";

/**
 * A per-request client acting as the signed-in reader (their auth cookie),
 * so row-level security applies exactly as in the browser. Server
 * Components can't set cookies; the proxy (src/proxy.ts) keeps them fresh.
 * Returns null when Supabase isn't configured.
 */
export async function getServerSupabase(): Promise<SupabaseClient | null> {
  if (!supabaseConfigured) return null;
  const store = await cookies();
  return createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll() {
        return store.getAll();
      },
      setAll() {
        /* read-only here; the proxy refreshes the session cookie */
      },
    },
  });
}
