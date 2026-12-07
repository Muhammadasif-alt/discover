// Check that Supabase is ready for the site: keys, tables, content, admin user.
//
//   npm run db:check
import { done, fail, loadEnv, supabaseAdmin } from "./_shared.mjs";

const env = loadEnv();
if (!env.url || !env.serviceKey) {
  fail(
    "Supabase keys are missing. Copy .env.example to .env.local and fill in\n" +
      "NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (Dashboard → Project Settings → API)."
  );
}
const supabase = supabaseAdmin(env.url, env.serviceKey);
const results = [];
const schemaHint = "Run supabase/schema.sql in the Supabase SQL Editor.";

/** Row count of a table, or -1 when the table is missing / unreadable. */
async function countRows(table, filter) {
  let query = supabase.from(table).select("*", { count: "exact", head: true });
  if (filter) query = filter(query);
  const { count, error } = await query;
  return error ? -1 : count;
}

const counts = {};
for (const table of ["site_content", "services", "posts", "submissions", "profiles"]) {
  counts[table] = await countRows(table);
  results.push({
    ok: counts[table] >= 0,
    label: counts[table] >= 0 ? `Table "${table}" (${counts[table]} rows)` : `Table "${table}" is missing`,
    hint: schemaHint,
  });
}

results.push({
  ok: counts.services > 0,
  label: `${Math.max(counts.services, 0)} service(s), ${Math.max(counts.posts, 0)} blog post(s), ${Math.max(counts.site_content, 0)} site section(s)`,
  hint: "No starter content yet. Run npm run db:seed (or supabase/seed.sql in the SQL Editor).",
});

if (counts.profiles >= 0) {
  const admins = await countRows("profiles", (query) => query.eq("role", "admin"));
  results.push({
    ok: admins > 0,
    label: `${Math.max(admins, 0)} admin user(s)`,
    hint: "Create one with: npm run admin:create -- --email you@example.com --password YourPassword",
  });
}

const { data: buckets, error: bucketError } = await supabase.storage.listBuckets();
results.push({
  ok: !bucketError && buckets.some((bucket) => bucket.name === "media"),
  label: 'Storage bucket "media" for admin image uploads',
  hint: schemaHint,
});

console.log("");
for (const result of results) {
  console.log(`  [${result.ok ? "OK" : "TODO"}] ${result.label}`);
  if (!result.ok && result.hint) console.log(`         -> ${result.hint}`);
}
console.log("");

if (results.every((result) => result.ok)) {
  done("Everything is set up. Start the site with: npm run dev");
} else {
  fail("Some steps above still need attention.");
}
