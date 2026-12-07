import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

import { getSupabaseEnv } from "@/lib/supabase/env";
import { fetchWithTimeout } from "@/lib/supabase/fetch";

const LOGIN_PATH = "/admin/login";

/**
 * Runs only for /admin routes:
 * 1. keeps the Supabase session fresh (token refresh) on every admin request
 * 2. sends visitors without a session to the login page before a page renders
 *
 * This is an optimistic check for a good experience. The real access control
 * lives in `getCurrentAdmin()` and in the database row-level security policies.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isLoginPage = pathname === LOGIN_PATH;
  let response = NextResponse.next({ request });

  const { url, anonKey } = getSupabaseEnv();

  // Not connected yet: the login page explains how to finish the setup.
  if (!url || !anonKey) {
    return isLoginPage ? response : NextResponse.redirect(new URL(LOGIN_PATH, request.url));
  }

  const supabase = createServerClient(url, anonKey, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (cookiesToSet) => {
        // Allow fresh cookies to be read by server components downstream.
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
    global: { fetch: fetchWithTimeout },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!isLoginPage && !user) {
    return NextResponse.redirect(new URL(LOGIN_PATH, request.url));
  }

  if (isLoginPage && user) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return response;
}

export const config = {
  matcher: ["/admin/:path*"],
};
