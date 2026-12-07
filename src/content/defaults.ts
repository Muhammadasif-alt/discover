import { serviceSchema, siteContentSchema, type Service, type SiteContent } from "@/lib/schemas/content";
import { postSchema, type Post } from "@/lib/schemas/post";

import postsJson from "./posts.json";
import servicesJson from "./services.json";
import siteJson from "./site.json";

/**
 * Starter content bundled with the app.
 *
 * It is shown when Supabase is not configured (or cannot be reached) and it is
 * the source for the database seed (`npm run db:seed`). Editing the JSON files
 * only changes the defaults, never content that is already stored in Supabase.
 * Parsing the JSON here means a mistake in a file fails the build, not a page.
 */
export const defaultSiteContent: SiteContent = siteContentSchema.parse(siteJson);
export const defaultServices: Service[] = serviceSchema.array().parse(servicesJson);
export const defaultPosts: Post[] = postSchema.array().parse(postsJson);
