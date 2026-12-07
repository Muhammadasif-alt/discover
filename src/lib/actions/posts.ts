"use server";

import { updateTag } from "next/cache";

import { CACHE_TAGS } from "@/lib/cache-tags";
import { postDeleteSchema, postInputSchema, type PostInput } from "@/lib/schemas/post";

import { defineAction } from "./shared";
import { ActionError } from "./types";

/**
 * Values from `<input type="datetime-local">` carry no timezone. Treat them as
 * UTC so a date shows up in the panel exactly as it was typed in.
 */
function toIso(value: string | null): string | null {
  if (!value?.trim()) return null;
  const trimmed = value.trim();
  const normalized = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/.test(trimmed)
    ? `${trimmed.slice(0, 16)}:00Z`
    : trimmed;
  const date = new Date(normalized);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

function toRow(input: PostInput, existingPublishedAt: string | null) {
  // A post keeps its original publish date unless the editor sets a new one.
  const publishedAt = input.status === "published"
    ? (toIso(input.publishedAt) ?? existingPublishedAt ?? new Date().toISOString())
    : existingPublishedAt;

  return {
    slug: input.slug,
    title: input.title,
    excerpt: input.excerpt,
    content: input.content,
    cover_image: input.coverImage,
    category: input.category,
    tags: input.tags,
    status: input.status,
    published_at: publishedAt,
    author: input.author,
    featured: input.featured,
    meta_title: input.metaTitle,
    meta_description: input.metaDescription,
  };
}

/** The toast text after saving a post, in plain words. */
function saveMessage({ isNew, wasPublished, isPublished }: { isNew: boolean; wasPublished: boolean; isPublished: boolean }): string {
  if (!isPublished) return wasPublished ? "Post switched back to draft. It is no longer visible on the website." : "Draft saved.";
  if (isNew || !wasPublished) return "Post published. It is live on the website.";
  return "Post updated.";
}

export const savePost = defineAction(postInputSchema, async (input, { supabase }) => {
  const id = input.id;
  let existing: { published_at: string | null; status: string | null } | null = null;

  if (id) {
    const { data, error } = await supabase.from("posts").select("published_at, status").eq("id", id).maybeSingle();
    if (error) throw new ActionError(error.message);
    if (!data) return { error: "This post no longer exists." };
    existing = data;
  }

  // Slugs are the public URL, so they have to be unique.
  const slugQuery = supabase.from("posts").select("id").eq("slug", input.slug);
  const { data: slugOwner, error: slugError } = await (id ? slugQuery.neq("id", id) : slugQuery).maybeSingle();
  if (slugError) throw new ActionError(slugError.message);
  if (slugOwner) {
    return { fieldErrors: { slug: "Another post already uses this web address. Try a different one." } };
  }

  const wasPublished = existing?.status === "published";
  const row = toRow(input, existing?.published_at ?? null);
  const result = id
    ? await supabase.from("posts").update(row).eq("id", id).select("id").single()
    : await supabase.from("posts").insert(row).select("id").single();
  if (result.error) throw new ActionError(result.error.message);

  updateTag(CACHE_TAGS.posts);

  return {
    success: true,
    message: saveMessage({ isNew: !id, wasPublished, isPublished: input.status === "published" }),
    redirectTo: `/admin/blog/${result.data.id}`,
  };
});

export const deletePost = defineAction(postDeleteSchema, async ({ id }, { supabase }) => {
  const { error } = await supabase.from("posts").delete().eq("id", id);
  if (error) throw new ActionError(error.message);

  updateTag(CACHE_TAGS.posts);

  return { success: true, message: "Post deleted.", redirectTo: "/admin/blog" };
});
