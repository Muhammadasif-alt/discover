import { format } from "date-fns";

/**
 * Dates are shown in UTC on purpose: the server and the browser then always
 * produce the same text, whatever their local time zones are.
 */
function toUtcClock(iso: string | null | undefined): Date | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return new Date(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate(), date.getUTCHours(), date.getUTCMinutes());
}

export function formatDate(iso: string | null | undefined, pattern = "MMMM d, yyyy"): string {
  const date = toUtcClock(iso);
  return date ? format(date, pattern) : "";
}

export function formatDateTime(iso: string | null | undefined): string {
  return formatDate(iso, "MMM d, yyyy, h:mm a");
}

/** "2026-12-01T09:00:00.000Z" -> "2026-12-01T09:00" for <input type="datetime-local">. */
export function toDateTimeInput(iso: string | null | undefined): string {
  return iso ? iso.slice(0, 16) : "";
}

export function initials(...parts: Array<string | null | undefined>): string {
  return parts
    .filter(Boolean)
    .map((part) => (part as string).trim().charAt(0).toUpperCase())
    .join("")
    .slice(0, 2);
}
