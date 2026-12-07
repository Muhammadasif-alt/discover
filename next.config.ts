import type { NextConfig } from "next";

import { IMAGE_HOSTNAMES, LOCAL_IMAGE_HOSTNAMES, getSupabaseHostname } from "./src/lib/image-hosts";

const supabaseHostname = getSupabaseHostname();

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    serverActions: {
      // Admin image uploads go through server actions.
      bodySizeLimit: "8mb",
    },
  },
  images: {
    remotePatterns: [
      ...IMAGE_HOSTNAMES.map((hostname) => ({ protocol: "https" as const, hostname })),
      ...LOCAL_IMAGE_HOSTNAMES.flatMap((hostname) => [
        { protocol: "http" as const, hostname },
        { protocol: "https" as const, hostname },
      ]),
      ...(supabaseHostname ? [{ protocol: "https" as const, hostname: supabaseHostname }] : []),
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
