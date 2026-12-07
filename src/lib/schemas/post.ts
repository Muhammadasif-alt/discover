import { z } from "zod";

export const postStatuses = ["draft", "published"] as const;
export type PostStatus = (typeof postStatuses)[number];

export const postStatusLabels: Record<PostStatus, string> = {
  draft: "Draft",
  published: "Published",
};

const text = z.string().default("");
const slugRule = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const slugMessage = "Use lowercase letters, numbers and hyphens only";

/** A blog post as it is read anywhere in the app. */
export const postSchema = z.object({
  id: z.string().default(""),
  slug: z.string().trim().min(1).max(96).regex(slugRule, slugMessage),
  title: z.string().default(""),
  excerpt: text,
  content: z.string().default(""),
  coverImage: text,
  category: z.string().default("General"),
  tags: z.array(z.string()).default([]),
  status: z.enum(postStatuses).default("draft"),
  publishedAt: z.string().nullable().default(null),
  author: z.string().default("Divorce Starter Team"),
  featured: z.boolean().default(false),
  metaTitle: text,
  metaDescription: text,
  createdAt: z.string().nullable().default(null),
  updatedAt: z.string().nullable().default(null),
});

export type Post = z.infer<typeof postSchema>;

/** What the admin editor submits. */
export const postInputSchema = z.object({
  id: z.string().optional(),
  slug: z.string().trim().min(1, "Slug is required").max(96).regex(slugRule, slugMessage),
  title: z.string().trim().min(1, "Title is required").max(160, "Keep the title under 160 characters"),
  excerpt: z.string().trim().max(400, "Keep the excerpt under 400 characters").default(""),
  content: z.string().default(""),
  coverImage: z.string().max(600).default(""),
  category: z.string().trim().min(1, "Category is required").max(60).default("General"),
  tags: z.array(z.string().trim().min(1).max(40)).max(12, "Up to 12 tags").default([]),
  status: z.enum(postStatuses),
  publishedAt: z.string().nullable().default(null),
  author: z.string().trim().max(120).default("Divorce Starter Team"),
  featured: z.boolean().default(false),
  metaTitle: z.string().max(70).default(""),
  metaDescription: z.string().max(170).default(""),
});

export type PostInput = z.infer<typeof postInputSchema>;

export const postDeleteSchema = z.object({
  id: z.string().min(1),
});

/** Rough reading time, based on an average of 225 words per minute. */
export function readingMinutes(content: string): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 225));
}

export function slugify(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 96)
    .replace(/-+$/g, "");
}
