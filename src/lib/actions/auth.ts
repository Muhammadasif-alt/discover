"use server";

import { redirect } from "next/navigation";

import { NOT_CONFIGURED_MESSAGE } from "@/lib/supabase/env";
import { SupabaseNotConfiguredError, createClient } from "@/lib/supabase/server";
import { loginSchema } from "@/lib/schemas/auth";

import { errorMessage, toFieldErrors } from "./shared";
import type { ActionState } from "./types";

export const login = async (_previous: ActionState, input: unknown): Promise<ActionState> => {
  const parsed = loginSchema.safeParse(input);
  if (!parsed.success) return toFieldErrors(parsed.error);

  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email: parsed.data.email,
      password: parsed.data.password,
    });
    if (error) return { error: "Incorrect email address or password." };

    // Only accounts with the admin role may enter the panel.
    const { data: isAdmin } = await supabase.rpc("is_admin");
    if (isAdmin !== true) {
      await supabase.auth.signOut();
      return {
        error: "This account does not have admin access. See the setup steps in README.md to create an admin.",
      };
    }

    return { success: true, redirectTo: "/admin" };
  } catch (error) {
    return {
      error: error instanceof SupabaseNotConfiguredError ? NOT_CONFIGURED_MESSAGE : errorMessage(error),
    };
  }
};

export async function logout(): Promise<void> {
  try {
    const supabase = await createClient();
    await supabase.auth.signOut();
  } catch {
    // Nothing to sign out of.
  }
  redirect("/admin/login");
}
