// Load the starter content (services, blog posts, site sections) into Supabase.
//
//   npm run db:seed        insert through the Supabase API (needs the service role key in .env.local)
//   npm run db:seed:sql    write supabase/seed.sql to run in the Dashboard SQL Editor instead
//
// Both modes skip rows that already exist, so seeding again never overwrites
// anything you have edited in the admin panel.
import { writeFileSync } from "node:fs";
import path from "node:path";

import { done, fail, loadEnv, readJson, requireEnv, root, supabaseAdmin } from "./_shared.mjs";

const serviceRows = readJson("services.json").map((service) => ({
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
}));

const postRows = readJson("posts.json").map((post) => ({
  slug: post.slug,
  title: post.title,
  excerpt: post.excerpt,
  content: post.content,
  cover_image: post.coverImage,
  category: post.category,
  tags: post.tags,
  status: post.status,
  published_at: post.publishedAt,
  author: post.author,
  featured: post.featured,
  meta_title: post.metaTitle,
  meta_description: post.metaDescription,
}));

const contentRows = Object.entries(readJson("site.json")).map(([key, value]) => ({ key, value }));

/* ------------------------------------------------------------------ */
/* SQL mode                                                             */
/* ------------------------------------------------------------------ */

const quote = (value) => `'${String(value).replaceAll("'", "''")}'`;

function sqlValue(value, isJson) {
  if (value === null || value === undefined) return "null";
  if (typeof value === "boolean" || typeof value === "number") return String(value);
  if (isJson) return `$content$${JSON.stringify(value)}$content$::jsonb`;
  if (Array.isArray(value)) return `array[${value.map(quote).join(", ")}]::text[]`;
  return quote(value);
}

function insertSql(table, rows, conflictColumn, jsonColumns = []) {
  const columns = Object.keys(rows[0]);
  const values = rows
    .map(
      (row) =>
        `  (${columns.map((column) => sqlValue(row[column], jsonColumns.includes(column))).join(", ")})`
    )
    .join(",\n");
  return [
    `insert into public.${table} (${columns.join(", ")})`,
    "values",
    values,
    `on conflict (${conflictColumn}) do nothing;`,
  ].join("\n");
}

function buildSql() {
  const header = `-- Divorce Starter · starter content
-- Run this in the Supabase SQL Editor AFTER supabase/schema.sql.
-- Safe to run again: rows that already exist are skipped, so your admin edits are kept.

`;
  return (
    header +
    "\n-- Homepage, about, contact and SEO sections\n" +
    insertSql("site_content", contentRows, "key", ["value"]) +
    "\n\n-- Services: Divorce, Immigration, Bankruptcy\n" +
    insertSql("services", serviceRows, "slug", ["features", "steps", "requirements", "faqs"]) +
    "\n\n-- Blog posts\n" +
    insertSql("posts", postRows, "slug") +
    "\n"
  );
}

if (process.argv.includes("--sql")) {
  const target = path.join(root, "supabase", "seed.sql");
  writeFileSync(target, buildSql(), "utf8");
  done(`Wrote ${target}. Run it in the Supabase SQL Editor after schema.sql.`);
} else {
  const { url, serviceKey } = requireEnv(loadEnv());
  const supabase = supabaseAdmin(url, serviceKey);

  const steps = [
    ["site_content", contentRows, "key", `${contentRows.length} site sections`],
    ["services", serviceRows, "slug", `${serviceRows.length} services`],
    ["posts", postRows, "slug", `${postRows.length} blog posts`],
  ];

  for (const [table, rows, onConflict, label] of steps) {
    const { error, count } = await supabase
      .from(table)
      .upsert(rows, { onConflict, ignoreDuplicates: true, count: "inserted" });
    if (error) {
      fail(
        `Could not seed "${table}": ${error.message}\n` +
          (error.code === "42P01" || /does not exist/i.test(error.message)
            ? "The tables are missing. Run supabase/schema.sql in the SQL Editor first."
            : "")
      );
    }
    console.log(`[OK] ${label}${count ? ` (${count} inserted, the rest already existed)` : ""}`);
  }
  done("Seed complete. Open /admin to start editing.");
}
