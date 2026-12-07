import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import type { SupabaseClient } from "@supabase/supabase-js";

import { defaultServices } from "@/content/defaults";
import { CACHE_TAGS } from "@/lib/cache-tags";
import { serviceSchema, type Service } from "@/lib/schemas/content";

import { mapRows, readWithFallback } from "./fallback";

export const SERVICE_COLUMNS =
  "id, slug, title, tagline, summary, description, price, timeline, image, image_alt, icon, accent, features, steps, requirements, faqs, is_active, sort_order, meta_description, created_at, updated_at";

/** Shape of a row in the `services` table (column names as stored in Supabase). */
export type ServiceRow = {
  id: string;
  slug: string;
  title: string | null;
  tagline: string | null;
  summary: string | null;
  description: string | null;
  price: string | null;
  timeline: string | null;
  image: string | null;
  image_alt: string | null;
  icon: string | null;
  accent: string | null;
  features: string[] | null;
  steps: { title: string; description: string }[] | null;
  requirements: string[] | null;
  faqs: { question: string; answer: string }[] | null;
  is_active: boolean | null;
  sort_order: number | null;
  meta_description: string | null;
  created_at: string | null;
  updated_at: string | null;
};

/** Active services in display order. Cached; refreshed when an admin saves a service. */
export async function getServices(): Promise<Service[]> {
  "use cache";
  cacheTag(CACHE_TAGS.services);
  cacheLife("hours");
  return loadServices();
}

async function loadServices(): Promise<Service[]> {
  return readWithFallback(
    async (supabase: SupabaseClient) => {
      const { data, error } = await supabase
        .from("services")
        .select(SERVICE_COLUMNS)
        .eq("is_active", true)
        .order("sort_order", { ascending: true })
        .order("title", { ascending: true });
      if (error) throw error;
      return mapRows(data as unknown as ServiceRow[], rowToService, "service");
    },
    defaultServices,
    "services",
  );
}

/** Looks the service up in the cached list, so it never adds a database call of its own. */
export async function getServiceBySlug(slug: string): Promise<Service | null> {
  const services = await getServices();
  return services.find((service) => service.slug === slug) ?? null;
}

export function rowToService(row: ServiceRow): Service {
  return serviceSchema.parse({
    id: row.id,
    slug: row.slug,
    title: row.title ?? "",
    tagline: row.tagline ?? "",
    summary: row.summary ?? "",
    description: row.description ?? "",
    price: row.price ?? "",
    timeline: row.timeline ?? "",
    image: row.image ?? "",
    imageAlt: row.image_alt ?? "",
    icon: row.icon ?? "file-text",
    accent: row.accent ?? "navy",
    features: row.features ?? [],
    steps: row.steps ?? [],
    requirements: row.requirements ?? [],
    faqs: row.faqs ?? [],
    isActive: row.is_active ?? true,
    sortOrder: row.sort_order ?? 0,
    metaDescription: row.meta_description ?? "",
  });
}
