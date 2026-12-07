import "server-only";

import { connection } from "next/server";

/**
 * Admin pages read the signed-in user's session and their data per request.
 * Calling this first thing in a page keeps `next build` from prerendering it
 * (and touching Supabase) at build time.
 */
export async function requireRequest(): Promise<void> {
  await connection();
}
