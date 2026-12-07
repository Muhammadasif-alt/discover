"use server";

import { updateTag } from "next/cache";
import { z } from "zod";

import { CACHE_TAGS } from "@/lib/cache-tags";
import { serviceSchema } from "@/lib/schemas/content";

import { defineAction } from "./shared";
import { ActionError } from "./types";

const serviceInputSchema = serviceSchema.extend({
  id: z.string().optional(),
  title: z.string().trim().min(1, "Title is required").max(80, "Keep the title under 80 characters"),
});

const serviceDeleteSchema = z.object({ id: z.string().min(1) });

function toRow(service: z.infer<typeof serviceInputSchema>) {
  return {
    slug: service.slug,
    title: service.title,
    tagline: service.tagline,
    summary: service.summary,
    description: service.description,
    price: service.price,
    timeline: service.timeline,
    image: service.image,
    image_alt: service.imageAlt,
    icon: service.icon,
    accent: service.accent,
    features: service.features,
    steps: service.steps,
    requirements: service.requirements,
    faqs: service.faqs,
    is_active: service.isActive,
    sort_order: service.sortOrder,
    meta_description: service.metaDescription,
  };
}

export const saveService = defineAction(serviceInputSchema, async (input, { supabase }) => {
  const id = input.id;

  if (id) {
    const { data: existing, error } = await supabase
      .from("services")
      .select("id")
      .eq("id", id)
      .maybeSingle();
    if (error) throw new ActionError(error.message);
    if (!existing) return { error: "This service no longer exists." };
  }

  // Slugs are the public URL, so they have to be unique.
  const slugQuery = supabase.from("services").select("id").eq("slug", input.slug);
  const { data: slugOwner, error: slugError } = await (id ? slugQuery.neq("id", id) : slugQuery).maybeSingle();
  if (slugError) throw new ActionError(slugError.message);
  if (slugOwner) {
    return { fieldErrors: { slug: "Another service already uses this slug. Try a different one." } };
  }

  const row = toRow(input);
  const result = id
    ? await supabase.from("services").update(row).eq("id", id).select("id").single()
    : await supabase.from("services").insert(row).select("id").single();
  if (result.error) throw new ActionError(result.error.message);

  updateTag(CACHE_TAGS.services);

  return {
    success: true,
    message: id ? "Service updated." : "Service created.",
    redirectTo: `/admin/services/${result.data.id}`,
  };
});

export const deleteService = defineAction(serviceDeleteSchema, async ({ id }, { supabase }) => {
  const { error } = await supabase.from("services").delete().eq("id", id);
  if (error) throw new ActionError(error.message);

  updateTag(CACHE_TAGS.services);

  return { success: true, message: "Service deleted.", redirectTo: "/admin/services" };
});
