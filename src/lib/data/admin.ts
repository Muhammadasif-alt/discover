import "server-only";

import { createClient } from "@/lib/supabase/server";
import type { ContentSectionKey, Service } from "@/lib/schemas/content";
import type { Post } from "@/lib/schemas/post";
import { submissionSchema, type Submission, type SubmissionStatus } from "@/lib/schemas/submission";
import { DataError } from "@/lib/actions/types";
import { checkError, sanitizeSearch } from "@/lib/actions/shared";
import { POST_COLUMNS, rowToPost, type PostRow } from "@/lib/data/posts";
import { SERVICE_COLUMNS, rowToService, type ServiceRow } from "@/lib/data/services";

/**
 * Uncached reads for the admin panel. They use the signed-in admin's session
 * and run on every request (inside the admin layout's Suspense boundary).
 */

export const SUBMISSION_PAGE_SIZE = 20;

type SubmissionRow = {
  id: string;
  first_name: string | null;
  last_name: string | null;
  email: string | null;
  phone: string | null;
  service: string | null;
  message: string | null;
  status: string | null;
  notes: string | null;
  is_read: boolean | null;
  source: string | null;
  created_at: string | null;
  updated_at: string | null;
};

const asRow = <T>(row: unknown) => row as T;

/* ------------------------------------------------------------------ */
/* Dashboard                                                            */
/* ------------------------------------------------------------------ */

export type DashboardStats = {
  totalSubmissions: number;
  newSubmissions: number;
  openSubmissions: number;
  publishedPosts: number;
  draftPosts: number;
  services: number;
  contentSections: number;
  recentSubmissions: Submission[];
  recentPosts: PostListItem[];
};

export async function getDashboardStats(): Promise<DashboardStats> {
  const supabase = await createClient();
  const countRows = (table: string) =>
    supabase.from(table).select("id", { count: "exact", head: true });

  const [total, fresh, open, posts, services, sections, recent, recentPosts] = await Promise.all([
    countRows("submissions"),
    countRows("submissions").eq("status", "new"),
    countRows("submissions").neq("status", "closed"),
    supabase.from("posts").select("status"),
    countRows("services"),
    supabase.from("site_content").select("key", { count: "exact", head: true }),
    supabase.from("submissions").select("*").order("created_at", { ascending: false }).limit(6),
    supabase.from("posts").select(POST_LIST_COLUMNS).order("updated_at", { ascending: false }).limit(5),
  ]);

  const statuses = checkError(posts).data?.map((row) => row.status) ?? [];

  return {
    totalSubmissions: checkError(total).count ?? 0,
    newSubmissions: checkError(fresh).count ?? 0,
    openSubmissions: checkError(open).count ?? 0,
    publishedPosts: statuses.filter((status) => status === "published").length,
    draftPosts: statuses.filter((status) => status !== "published").length,
    services: checkError(services).count ?? 0,
    contentSections: checkError(sections).count ?? 0,
    recentSubmissions: checkError(recent).data?.map((row) => rowToSubmission(asRow<SubmissionRow>(row))) ?? [],
    recentPosts: checkError(recentPosts).data?.map((row) => rowToPostListItem(asRow<PostRow>(row))) ?? [],
  };
}

export type SetupStatus = {
  /** False when the tables from supabase/schema.sql have not been created yet. */
  schemaReady: boolean;
  /** False when the database holds no services, posts or content yet. */
  contentSeeded: boolean;
};

export async function getSetupStatus(): Promise<SetupStatus> {
  const supabase = await createClient();
  const [content, services, posts] = await Promise.all([
    supabase.from("site_content").select("key", { count: "exact", head: true }),
    supabase.from("services").select("id", { count: "exact", head: true }),
    supabase.from("posts").select("id", { count: "exact", head: true }),
  ]);
  return {
    schemaReady: !content.error && !services.error && !posts.error,
    contentSeeded: (content.count ?? 0) + (services.count ?? 0) + (posts.count ?? 0) > 0,
  };
}

export async function countNewSubmissions(): Promise<number> {
  const supabase = await createClient();
  const { count, error } = await supabase
    .from("submissions")
    .select("id", { count: "exact", head: true })
    .eq("status", "new");
  if (error) return 0;
  return count ?? 0;
}

/* ------------------------------------------------------------------ */
/* Submissions                                                          */
/* ------------------------------------------------------------------ */

export type SubmissionFilters = {
  status: SubmissionStatus | "open" | "all";
  service: string;
  query: string;
  page: number;
};

export type SubmissionPage = {
  items: Submission[];
  total: number;
  page: number;
  pageCount: number;
  perPage: number;
};

export async function listSubmissions(filters: SubmissionFilters): Promise<SubmissionPage> {
  const supabase = await createClient();
  const page = Math.max(1, filters.page);
  const term = sanitizeSearch(filters.query);

  // The count query and the data query must share the same filters.
  const build = (columns: string, options?: { count: "exact"; head: true }) => {
    let query = supabase.from("submissions").select(columns, options);
    if (filters.status === "open") {
      query = query.neq("status", "closed");
    } else if (filters.status !== "all") {
      query = query.eq("status", filters.status);
    }
    if (filters.service && filters.service !== "all") {
      query = query.eq("service", filters.service);
    }
    if (term) {
      const like = `%${term}%`;
      query = query.or(
        `first_name.ilike.${like},last_name.ilike.${like},email.ilike.${like},message.ilike.${like}`,
      );
    }
    return query;
  };

  const [countResult, dataResult] = await Promise.all([
    build("id", { count: "exact", head: true }),
    build("*")
      .order("created_at", { ascending: false })
      .range((page - 1) * SUBMISSION_PAGE_SIZE, page * SUBMISSION_PAGE_SIZE - 1),
  ]);

  const total = checkError(countResult).count ?? 0;
  return {
    items: checkError(dataResult).data?.map((row) => rowToSubmission(asRow<SubmissionRow>(row))) ?? [],
    total,
    page,
    pageCount: Math.max(1, Math.ceil(total / SUBMISSION_PAGE_SIZE)),
    perPage: SUBMISSION_PAGE_SIZE,
  };
}

/** Opens a submission for the admin and marks it as read. */
export async function getSubmission(id: string): Promise<Submission | null> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("submissions").select("*").eq("id", id).maybeSingle();

  if (error) {
    // An id that is not a uuid (22P02) simply does not match anything.
    if (error.code === "22P02") return null;
    throw new DataError(error.message);
  }
  if (!data) return null;

  const row = asRow<SubmissionRow>(data);
  if (!row.is_read) {
    await supabase.from("submissions").update({ is_read: true }).eq("id", id);
    row.is_read = true;
  }

  return rowToSubmission(row);
}

export function rowToSubmission(row: SubmissionRow): Submission {
  return submissionSchema.parse({
    id: row.id,
    firstName: row.first_name ?? "",
    lastName: row.last_name ?? "",
    email: row.email ?? "",
    phone: row.phone ?? "",
    service: row.service ?? "general",
    message: row.message ?? "",
    status: row.status ?? "new",
    notes: row.notes ?? "",
    isRead: row.is_read ?? false,
    source: row.source ?? "",
    createdAt: row.created_at ?? "",
    updatedAt: row.updated_at ?? "",
  });
}

/* ------------------------------------------------------------------ */
/* Posts                                                                */
/* ------------------------------------------------------------------ */

export const POST_LIST_COLUMNS =
  "id, slug, title, status, category, featured, cover_image, published_at, updated_at, author";

export type PostListItem = Pick<
  Post,
  "id" | "slug" | "title" | "status" | "category" | "featured" | "coverImage" | "publishedAt" | "updatedAt" | "author"
>;

function rowToPostListItem(row: PostRow): PostListItem {
  const post = rowToPost(row);
  return {
    id: post.id,
    slug: post.slug,
    title: post.title,
    status: post.status,
    category: post.category,
    featured: post.featured,
    coverImage: post.coverImage,
    publishedAt: post.publishedAt,
    updatedAt: post.updatedAt,
    author: post.author,
  };
}

export async function listPostsAdmin(): Promise<PostListItem[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("posts")
    .select(POST_LIST_COLUMNS)
    .order("updated_at", { ascending: false });
  return checkError({ data, error }).data?.map((row) => rowToPostListItem(asRow<PostRow>(row))) ?? [];
}

/** Categories of the existing posts, followed by the preset ones, for the suggestions in the post editor. */
export async function listPostCategories(preset: string[] = []): Promise<string[]> {
  const posts = await listPostsAdmin();
  return [...new Set([...posts.map((post) => post.category).filter(Boolean), ...preset])];
}

export async function getPostAdmin(id: string): Promise<Post | null> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("posts").select(POST_COLUMNS).eq("id", id).maybeSingle();
  if (error) {
    if (error.code === "22P02") return null;
    throw new DataError(error.message);
  }
  return data ? rowToPost(asRow<PostRow>(data)) : null;
}

/* ------------------------------------------------------------------ */
/* Services and site content                                            */
/* ------------------------------------------------------------------ */

export async function listServicesAdmin(): Promise<Service[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("services")
    .select(SERVICE_COLUMNS)
    .order("sort_order", { ascending: true })
    .order("title", { ascending: true });
  return checkError({ data, error }).data?.map((row) => rowToService(asRow<ServiceRow>(row))) ?? [];
}

/** Stored sections as saved from the admin (already validated at save time). */
export async function getStoredContent(): Promise<Partial<Record<ContentSectionKey, unknown>>> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("site_content").select("key, value");
  const stored: Partial<Record<ContentSectionKey, unknown>> = {};
  for (const row of checkError({ data, error }).data ?? []) {
    stored[row.key as ContentSectionKey] = row.value;
  }
  return stored;
}
