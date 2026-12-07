export function getSupabaseEnv() {
  return {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? "",
    anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ?? "",
  };
}

export function isSupabaseConfigured(): boolean {
  const { url, anonKey } = getSupabaseEnv();
  return url.length > 0 && anonKey.length > 0;
}

export const NOT_CONFIGURED_MESSAGE =
  "Supabase is not connected yet. Add your project keys to .env.local and restart the server.";
