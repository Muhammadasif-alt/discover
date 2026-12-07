"use server";

import { createClient, SupabaseNotConfiguredError } from "@/lib/supabase/server";
import { NOT_CONFIGURED_MESSAGE } from "@/lib/supabase/env";
import { leadSchema } from "@/lib/schemas/submission";

import { toFieldErrors } from "./shared";
import type { ActionState } from "./types";

/**
 * Receives a message from the public contact form and stores it in the
 * `submissions` table, where it shows up in the admin panel.
 */
export const submitLead = async (_previous: ActionState, input: unknown): Promise<ActionState> => {
  const parsed = leadSchema.safeParse(input);
  if (!parsed.success) return toFieldErrors(parsed.error);

  // The hidden "website" field is a honeypot. Real visitors never fill it in,
  // so anything that did is a bot: pretend it worked and store nothing.
  if (parsed.data.website) return { success: true };

  const lead = parsed.data;

  try {
    const supabase = await createClient();
    const { error } = await supabase.from("submissions").insert({
      first_name: lead.firstName,
      last_name: lead.lastName,
      email: lead.email,
      phone: lead.phone,
      service: lead.service,
      message: lead.message,
      source: lead.source,
      status: "new",
    });
    if (error) throw error;

    return { success: true };
  } catch (error) {
    console.error("[lead] Could not save the contact form:", error);
    return {
      error:
        error instanceof SupabaseNotConfiguredError
          ? NOT_CONFIGURED_MESSAGE
          : "We could not send your message right now. Please try again in a few minutes.",
    }
  }
};
