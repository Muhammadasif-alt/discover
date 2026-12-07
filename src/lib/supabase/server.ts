import "server-only";

import { createServerClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import { cache } from "react";
import { cookies } from "next/headers";

import { NOT_CONFIGURED_MESSAGE, getSupabaseEnv } from "./env";
import { fetchWithTimeout } from "./fetch";

export class SupabaseNotConfiguredError extends Error {
  constructor() {
    super(NOT_CONFIGURED_MESSAGE);
    this.name = "SupabaseNotConfiguredError";
  }
}

/**
 * Supabase client bound to the visitor's session cookies.
 *
 * Use in server actions, route handlers, and server components that render
 * inside a `<Suspense>` boundary (reading cookies makes a component dynamic).
 */
export const createClient = cache(async (): Promise<SupabaseClient> => {
  const { url, anonKey } = getSupabaseEnv();
  if (!url || !anonKey) throw new SupabaseNotConfiguredError();

  const cookieStore = await cookies();

  return createServerClient(url, anonKey, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll: async (cookiesToSet) => {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch {
          // Cookies cannot be written while a page is rendering. The proxy
          // refreshes the session on every /admin request, so this is safe to skip.
        }
      },
    },
    global: { fetch: fetchWithTimeout },
  });
});
