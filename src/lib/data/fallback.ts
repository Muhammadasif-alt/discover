import "server-only";

import type { SupabaseClient } from "@supabase/supabase-js";

import { createPublicClient } from "@/lib/supabase/public";

/**
 * Reads public data for a cached page.
 *
 * When Supabase has not been configured, or the read fails (offline, tables
 * not created yet), the bundled defaults are served so the public site keeps
 * working. An empty table is a valid result and is not replaced.
 */
export async function readWithFallback<T>(
  read: (supabase: SupabaseClient) => Promise<T>,
  fallback: T,
  label: string,
): Promise<T> {
  const supabase = createPublicClient();
  if (!supabase) return fallback;

  try {
    return await read(supabase);
  } catch (error) {
    console.warn(
      `[content] Could not read ${label} from Supabase, using bundled defaults:`,
      error instanceof Error ? error.message : error,
    );
    return fallback;
  }
}

/** Converts database rows, dropping (and logging) rows that do not match their schema. */
export function mapRows<TRow, T>(
  rows: TRow[] | null | undefined,
  toDomain: (row: TRow) => T,
  label: string,
): T[] {
  return (rows ?? []).flatMap((row) => {
    try {
      return [toDomain(row)];
    } catch (error) {
      console.warn(`[content] Skipping an invalid ${label} row:`, error);
      return [];
    }
  });
}
