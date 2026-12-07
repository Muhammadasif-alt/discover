import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import type { SupabaseClient } from "@supabase/supabase-js";

import { defaultPosts } from "@/content/defaults";
import { CACHE_TAGS } from "@/lib/cache-tags";
import { postSchema, readingMinutes, type Post } from "@/lib/schemas/post";

import { mapRows, readWithFallback } from "./fallback";

export const POST_COLUMNS =
  "id, slug, title, excerpt, content, cover_image, category, tags, status, published_at, author, featured, meta_title, meta_description, created_at, updated_at";

/** Shape of a row in the `posts` table (column names as stored in Supabase). */
export type PostRow = {
  id: string;
  slug: string;
  title: string | null;
  excerpt: string | null;
  content: string | null;
  cover_image: string | null;
  category: string | null;
  tags: string[] | null;
  status: string | null;
  published_at: string | null;
  author: string | null;
  featured: boolean | null;
  meta_title: string | null;
  meta_description: string | null;
  created_at: string | null;
  updated_at: string | null;
};

export type PostWithReading = Post & { readingMinutes: number };

/** Published posts, newest first. Cached; refreshed when an admin saves a post. */
export async function getPublishedPosts(): Promise<PostWithReading[]> {
  "use cache";
  cacheTag(CACHE_TAGS.posts);
  cacheLife("hours");
  return loadPublishedPosts();
}

async function loadPublishedPosts(): Promise<PostWithReading[]> {
  return readWithFallback(
    async (supabase: SupabaseClient) => {
      const { data, error } = await supabase
        .from("posts")
        .select(POST_COLUMNS)
        .eq("status", "published")
        .order("published_at", { ascending: false, nullsFirst: false })
        .order("created_at", { ascending: false });
      if (error) throw error;
      return mapRows(
        data as unknown as PostRow[],
        (row) => withReadingTime(rowToPost(row)),
        "post",
      );
    },
    defaultPosts.map((post) => withReadingTime(post)),
    "blog posts",
  );
}

export function withReadingTime(post: Post): PostWithReading {
  return { ...post, readingMinutes: readingMinutes(post.content) };
}

/** Looks the post up in the cached list, so it never adds a database call of its own. */
export async function getPostBySlug(slug: string): Promise<PostWithReading | null> {
  const posts = await getPublishedPosts();
  return posts.find((post) => post.slug === slug) ?? null;
}

/** Posts from the same category first, then the newest others. */
export function pickRelatedPosts(posts: PostWithReading[], post: PostWithReading, limit = 3): PostWithReading[] {
  const others = posts.filter((item) => item.id !== post.id && item.slug !== post.slug);
  const sameCategory = others.filter((item) => item.category === post.category);
  const rest = others.filter((item) => item.category !== post.category);
  return [...sameCategory, ...rest].slice(0, limit);
}

/** Distinct categories in order of first appearance. */
export function listCategories(posts: PostWithReading[]): string[] {
  return [...new Set(posts.map((post) => post.category).filter(Boolean))];
}

export function rowToPost(row: PostRow): Post {
  return postSchema.parse({
    id: row.id,
    slug: row.slug,
    title: row.title ?? "",
    excerpt: row.excerpt ?? "",
    content: row.content ?? "",
    coverImage: row.cover_image ?? "",
    category: row.category ?? "General",
    tags: row.tags ?? [],
    status: row.status ?? "draft",
    publishedAt: row.published_at,
    author: row.author ?? "Divorce Starter Team",
    featured: row.featured ?? false,
    metaTitle: row.meta_title ?? "",
    metaDescription: row.meta_description ?? "",
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  });
}
