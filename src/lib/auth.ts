import "server-only";

import { cacheLife } from "next/cache";
import { redirect } from "next/navigation";
import type { SupabaseClient, User } from "@supabase/supabase-js";

import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { ActionError } from "@/lib/actions/types";

export type AdminUser = { id: string; email: string };

/** Database-backed admin check (public.is_admin() reads the user's JWT). */
async function isAdmin(supabase: SupabaseClient): Promise<boolean> {
  const { data } = await supabase.rpc("is_admin");
  return data === true;
}

/**
 * The signed-in admin for the current request, or a redirect to the login page.
 * Reads the session cookie, so it must be rendered inside a `<Suspense>`.
 */
export async function getCurrentAdmin(): Promise<AdminUser> {
  "use cache: private";
  cacheLife({ stale: 60 });

  if (!isSupabaseConfigured()) redirect("/admin/login");

  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  const user = data.user;

  if (!user) redirect("/admin/login");

  if (!(await isAdmin(supabase))) {
    await supabase.auth.signOut();
    redirect("/admin/login");
  }

  return { id: user.id, email: user.email ?? "" };
}

/** Same check for server actions. Throws an ActionError instead of redirecting. */
export async function requireAdmin(): Promise<{ supabase: SupabaseClient; user: User }> {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  const user = data.user;

  if (!user) {
    throw new ActionError("Your session has expired. Please sign in again.");
  }
  if (!(await isAdmin(supabase))) {
    throw new ActionError("This account does not have admin access.");
  }

  return { supabase, user };
}
