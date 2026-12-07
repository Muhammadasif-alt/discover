/** Shared result shape returned by every server action in the app. */
export type ActionState = {
  /** The action finished successfully. */
  success?: boolean;
  /** Message shown as a toast when the action fails as a whole. */
  error?: string;
  /** Validation messages per field, keyed by field name (dots for nesting). */
  fieldErrors?: Record<string, string>;
  /** Success message shown as a toast. */
  message?: string;
  /** Where the client should navigate after a successful action. */
  redirectTo?: string;
};

/** An error whose message is safe to show to the person using the form. */
export class ActionError extends Error {}

/** A failed read from Supabase in the admin panel. */
export class DataError extends Error {}
