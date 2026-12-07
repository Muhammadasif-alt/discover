/**
 * Every Supabase request gets a hard timeout so an unreachable database can
 * never hang a page render or a `next build`.
 */
export const fetchWithTimeout: typeof fetch = (input, init) =>
  fetch(input, { ...init, signal: AbortSignal.timeout(10_000) });
