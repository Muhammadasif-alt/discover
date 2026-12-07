import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import type { SupabaseClient } from "@supabase/supabase-js";

import { defaultSiteContent } from "@/content/defaults";
import { CACHE_TAGS } from "@/lib/cache-tags";
import { contentSectionKeys, siteContentSchema, type SiteContent } from "@/lib/schemas/content";

import { readWithFallback } from "./fallback";

/** All editable site sections. Cached; refreshed when an admin saves content. */
export async function getSiteContent(): Promise<SiteContent> {
  "use cache";
  cacheTag(CACHE_TAGS.content);
  cacheLife("hours");
  return loadSiteContent();
}

async function loadSiteContent(): Promise<SiteContent> {
  return readWithFallback(
    async (supabase: SupabaseClient) => {
      const { data, error } = await supabase.from("site_content").select("key, value");
      if (error) throw error;
      return mergeContent(data ?? []);
    },
    defaultSiteContent,
    "site content",
  );
}

/** Current year for the footer copyright. Cached so prerendering stays deterministic. */
export async function getCurrentYear(): Promise<number> {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

/**
 * Stored sections replace the bundled defaults one by one. A section that does
 * not validate is ignored so one bad row can never take the whole site down.
 */
function mergeContent(rows: { key: string; value: unknown }[]): SiteContent {
  const stored = new Map(rows.map((row) => [row.key, row.value]));
  const merged: Record<string, unknown> = { ...defaultSiteContent };

  for (const key of contentSectionKeys) {
    const value = stored.get(key);
    if (value === undefined) continue;

    const result = siteContentSchema.shape[key].safeParse(value);
    if (result.success) {
      merged[key] = result.data;
    } else {
      console.warn(`[content] Stored "${key}" section is invalid, using the default instead.`);
    }
  }

  return siteContentSchema.parse(merged);
}
