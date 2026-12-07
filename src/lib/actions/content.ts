"use server";

import { updateTag } from "next/cache";
import { z } from "zod";

import { CACHE_TAGS } from "@/lib/cache-tags";
import { contentSectionKeys, siteContentSchema } from "@/lib/schemas/content";

import { defineAction, toFieldErrors } from "./shared";
import { ActionError } from "./types";

const saveSectionSchema = z.object({
  key: z.enum(contentSectionKeys),
  value: z.unknown(),
});

/**
 * Saves one section (hero, faq, testimonials, ...) of the site content.
 * Each section is one row in `site_content` with its JSON value.
 */
export const saveContentSection = defineAction(
  saveSectionSchema,
  async ({ key, value }, { supabase }) => {
    const section = siteContentSchema.shape[key].safeParse(value);
    if (!section.success) return toFieldErrors(section.error);

    const { error } = await supabase
      .from("site_content")
      .upsert({ key, value: section.data }, { onConflict: "key" });
    if (error) throw new ActionError(error.message);

    updateTag(CACHE_TAGS.content);

    return { success: true, message: "Saved. The public site is updated." };
  },
);
