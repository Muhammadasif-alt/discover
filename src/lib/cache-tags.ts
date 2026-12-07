/**
 * Cache tags for public content. The cached data functions in src/lib/data are
 * tagged with these, and the admin server actions call `updateTag()` with the
 * same names so edits appear on the public site immediately.
 */
export const CACHE_TAGS = {
  content: "content",
  services: "services",
  posts: "posts",
} as const;
