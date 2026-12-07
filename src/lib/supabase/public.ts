import "server-only";

import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import type { SupabaseClient } from "@supabase/supabase-js";

import { getSupabaseEnv } from "./env";
import { fetchWithTimeout } from "./fetch";

/**
 * Cookie-less client for reading public data inside `"use cache"` functions
 * (cached code must not touch request APIs such as cookies).
 * Row-level security limits it to published posts, active services and public
 * site content. Returns null when Supabase has not been configured.
 */
export function createPublicClient(): SupabaseClient | null {
  const { url, anonKey } = getSupabaseEnv();
  if (!url || !anonKey) return null;

  return createSupabaseClient(url, anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
    global: { fetch: fetchWithTimeout },
  });
}
