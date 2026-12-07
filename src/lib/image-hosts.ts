/**
 * Image hosts next/image is allowed to optimise.
 * Keep in sync with `images.remotePatterns` in next.config.ts.
 */
export const IMAGE_HOSTNAMES = ["images.unsplash.com", "plus.unsplash.com", "images.pexels.com"];

export const LOCAL_IMAGE_HOSTNAMES = ["localhost", "127.0.0.1"];

export function getSupabaseHostname(): string | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url) return null;
  try {
    return new URL(url).hostname;
  } catch {
    return null;
  }
}

/** True for local paths and hosts that are optimised through next/image. */
export function isOptimizableImageSrc(src: string): boolean {
  if (!src || src.startsWith("data:") || src.startsWith("blob:")) return false;
  if (src.startsWith("/")) return true;
  try {
    const { hostname } = new URL(src);
    return (
      IMAGE_HOSTNAMES.includes(hostname) ||
      LOCAL_IMAGE_HOSTNAMES.includes(hostname) ||
      hostname === getSupabaseHostname()
    );
  } catch {
    return false;
  }
}
