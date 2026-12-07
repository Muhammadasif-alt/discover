# Divorce Starter — Website + Admin Panel

A complete website for a legal document-preparation business, built with **Next.js 16 (App Router)**, **shadcn/ui (Base UI)**, **Tailwind CSS 4** and **Supabase**.

- **Public site** — homepage with hero, services, testimonials and FAQ; one page per service (Divorce, Immigration, Bankruptcy); a blog; About, Contact, Privacy and Terms pages. All colors come from the logo.
- **Admin panel** at `/admin` — see every form submission, write and publish blog posts, edit the services, and edit all text/photos of the site. No code needed.
- **Contact forms** save straight to the database and appear under **Admin → Submissions** within seconds.

The site works out of the box with built-in starter content, even before Supabase is connected. Once connected, everything becomes editable from the admin panel.

---

## 1. Requirements

- **Node.js 20.9 or newer** (LTS recommended) — download from <https://nodejs.org> or run `winget install OpenJS.NodeJS.LTS`
- A free [Supabase](https://supabase.com) project for the database, login and image uploads

## 2. Install and run

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. The admin panel is at <http://localhost:3000/admin>.

## 3. Connect Supabase (one-time setup)

Without this the site still runs and shows its built-in content, but forms cannot be saved and the admin panel cannot log in.

1. **Create a project** at <https://supabase.com> (remember the password you choose).
2. **Copy the keys**: in Supabase go to **Project Settings → API** and copy the **Project URL**, the **anon public** key and the **service_role** key.
3. **Create your environment file** in the project root:

   ```bash
   # Windows (PowerShell)
   Copy-Item .env.example .env.local
   # macOS / Linux
   cp .env.example .env.local
   ```

   Fill in the three values, then **restart `npm run dev`** (env files are only read at startup).
4. **Create the database tables**: in Supabase open **SQL Editor → New query**, paste the whole contents of [`supabase/schema.sql`](supabase/schema.sql) and press **Run**. This creates the tables, security rules (RLS), the admin helper functions and a `media` bucket for image uploads.
5. **Load the starter content** (3 services, 9 blog articles, site text) so it becomes editable:

   ```bash
   npm run db:seed
   ```

   (Alternative: run [`supabase/seed.sql`](supabase/seed.sql) in the SQL Editor.)
6. **Create your admin login**:

   ```bash
   npm run admin:create -- --email you@example.com --password "a-strong-password"
   ```

   This creates the user, confirms it and gives it the admin role. Prefer doing it in the dashboard? Add the user under **Authentication → Users** (with *Auto Confirm User* ticked), then run `select public.make_admin('you@example.com');` in the SQL Editor.
7. **Turn off public sign-ups** (the admin is the only account you need): **Authentication → Sign In / Up → Disable new user sign-ups**.
8. **Check everything**:

   ```bash
   npm run db:check
   ```

Now sign in at `/admin` with your email and password.

> **Deploying to Netlify:** the "Deploy manually" drag-and-drop page is only for static sites — this app needs the Netlify CLI (a `netlify.toml` is already included):
>
> ```bash
> npm install -g netlify-cli
> netlify login
> # in the project folder:
> netlify init                                  # create + link the site
> netlify env:set NEXT_PUBLIC_SUPABASE_URL "https://xxxx.supabase.co"
> netlify env:set NEXT_PUBLIC_SUPABASE_ANON_KEY "eyJ…"
> netlify env:set SUPABASE_SERVICE_ROLE_KEY "eyJ…"
> netlify env:set NEXT_PUBLIC_SITE_URL "https://your-site.netlify.app"
> netlify deploy --build --prod
> ```
>
> Afterwards, in Supabase → **Authentication → URL Configuration** set the **Site URL** to your Netlify address so admin login works on the live domain. (On Vercel it is even simpler: `npm i -g vercel && vercel`.)

## 4. Using the admin panel

| Section | What you can do |
| --- | --- |
| **Dashboard** | New messages, counts, recent edits, quick links |
| **Submissions** | Every message from the contact forms. Filter by status/service, search, edit contact details, write internal notes, mark read/contacted/in-progress/closed, reply by email or phone |
| **Blog** | Write posts in Markdown with a live preview, upload photos, save drafts or publish, schedule by date, edit SEO titles/descriptions, mark one post as *featured* |
| **Services** | Edit the Divorce / Immigration / Bankruptcy pages: text, price, timeline, photo, what's included, process steps, required documents, FAQs, show/hide a service |
| **Site content** | Every other text and photo on the site: hero headline, stats, how-it-works, testimonials, FAQ, call-to-action banner, About page, contact details, SEO share image, legal disclaimer |

Changes appear on the website immediately after saving.

## 5. Useful commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server at <http://localhost:3000> |
| `npm run build` / `npm start` | Production build / serve it |
| `npm run lint` / `npm run typecheck` | ESLint / TypeScript check |
| `npm run db:seed` | Load starter content into Supabase |
| `npm run admin:create -- --email … --password …` | Create the admin login |
| `npm run db:check` | Verify the Supabase setup step by step |

## 6. Project structure

```
src/
  app/(site)/        public pages: home, services/[slug], blog, about, contact, privacy, terms
  app/admin/         admin panel: login + dashboard, submissions, blog, services, site content
  components/site/   public site sections and cards
  components/admin/  admin forms, editors, tables
  components/ui/     shadcn/ui components (Base UI)
  lib/schemas/       zod schemas — the single source of truth for all data
  lib/actions/       server actions (save post, submit form, upload image, …)
  lib/data/          database reads with built-in content as fallback
  content/           built-in starter content (site.json, services.json, posts.json)
supabase/            schema.sql (tables + security) and seed.sql
scripts/             db:seed, admin:create, db:check helpers
public/              logo, photos, og.png
```

**How editing works:** the site reads from Supabase when it is configured and falls back to the built-in JSON content otherwise. When an admin saves, a server action validates the input with the same zod schema, writes to Supabase and refreshes the site cache.

## 7. Notes

- **Sample content**: the stats, testimonials and contact details are placeholders — replace them from **Admin → Site content** before going live.
- **Photos** are stock images from Unsplash (free for commercial use). Swap them from the admin's image fields whenever you like; uploads go to the Supabase `media` bucket and are resized automatically.
- **Security**: every admin action checks the signed-in user's role server-side, the database tables are protected by row-level security, and public visitors can only *insert* new submissions — never read them.
