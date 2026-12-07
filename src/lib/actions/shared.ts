import "server-only";

import type { z } from "zod";

import { requireAdmin } from "@/lib/auth";

import { ActionError, DataError, type ActionState } from "./types";

type ActionContext = Awaited<ReturnType<typeof requireAdmin>>;

/** Turns a zod failure into `{ fieldErrors: { title: "Title is required" } }`. */
export function toFieldErrors(error: z.ZodError): ActionState {
  const fieldErrors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.length > 0 ? issue.path.join(".") : "form";
    if (!fieldErrors[key]) fieldErrors[key] = issue.message;
  }
  return { fieldErrors };
}

/** A message that is safe to show to the user; anything else is logged and hidden. */
export function errorMessage(error: unknown, fallback = "Something went wrong. Please try again."): string {
  if (error instanceof ActionError || error instanceof DataError) return error.message;
  console.error("[divorce-starter]", error);
  return fallback;
}

/**
 * Wraps a server action body with the boilerplate every admin action needs:
 * zod validation, the admin check and one place for error handling.
 *
 * The returned function matches `useActionState`: (previousState, input).
 *
 * ```ts
 * export const savePost = defineAction(postSchema, async (post, { supabase }) => {
 *   await supabase.from("posts").upsert(post);
 * });
 * ```
 */
export function defineAction<T>(
  schema: z.ZodType<T>,
  handler: (data: T, context: ActionContext) => Promise<ActionState | void>,
) {
  return async (_previous: ActionState, input: unknown): Promise<ActionState> => {
    const parsed = schema.safeParse(input);
    if (!parsed.success) return toFieldErrors(parsed.error);

    try {
      const context = await requireAdmin();
      const result = await handler(parsed.data, context);
      return result ?? { success: true };
    } catch (error) {
      return { error: errorMessage(error) };
    }
  };
}

/** Throws a DataError when a Supabase query failed; otherwise returns the result untouched. */
export function checkError<T extends { error: { message: string } | null }>(result: T): T {
  if (result.error) throw new DataError(result.error.message);
  return result;
}

/** Removes characters that would break a PostgREST `.or()` filter string. */
export function sanitizeSearch(value: string): string {
  return value.replace(/[%(),*."\\]/g, " ").replace(/\s+/g, " ").trim().slice(0, 80);
}
