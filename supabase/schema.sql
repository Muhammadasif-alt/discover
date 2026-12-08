-- ============================================================================
-- Divorce Starter · Supabase schema
--
-- Run this whole file in the Supabase SQL Editor (Dashboard → SQL Editor).
-- It is safe to run again: it only creates what is missing.
--
-- Tables
--   profiles     one row per auth user, holds the admin role
--   services     Divorce / Immigration / Bankruptcy pages
--   posts        blog articles
--   submissions  messages from the website contact form
--   site_content homepage, about, contact, SEO ... (one row per section)
-- ============================================================================

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  role text not null default 'member' check (role in ('member', 'admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null default '',
  tagline text not null default '',
  summary text not null default '',
  description text not null default '',
  price text not null default '',
  timeline text not null default '',
  image text not null default '',
  image_alt text not null default '',
  icon text not null default 'file-text',
  accent text not null default 'navy',
  features jsonb not null default '[]',
  steps jsonb not null default '[]',
  requirements jsonb not null default '[]',
  faqs jsonb not null default '[]',
  is_active boolean not null default true,
  sort_order integer not null default 0,
  meta_description text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.services drop constraint if exists services_accent_check;
alter table public.services
  add constraint services_accent_check check (accent in ('navy', 'sky', 'lime', 'sun'));

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null default '',
  excerpt text not null default '',
  content text not null default '',
  cover_image text not null default '',
  category text not null default 'General',
  tags text[] not null default '{}',
  status text not null default 'draft',
  published_at timestamptz,
  author text not null default 'Divorce Starter Team',
  featured boolean not null default false,
  meta_title text not null default '',
  meta_description text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.posts drop constraint if exists posts_status_check;
alter table public.posts add constraint posts_status_check check (status in ('draft', 'published'));

create index if not exists posts_published_idx
  on public.posts (status, published_at desc);
create index if not exists posts_category_idx on public.posts (category);

create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  first_name text not null default '',
  last_name text not null default '',
  email text not null default '',
  phone text not null default '',
  service text not null default 'general',
  message text not null default '',
  status text not null default 'new',
  notes text not null default '',
  is_read boolean not null default false,
  source text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.submissions drop constraint if exists submissions_status_check;
alter table public.submissions
  add constraint submissions_status_check check (status in ('new', 'contacted', 'in_progress', 'closed'));

create index if not exists submissions_created_idx
  on public.submissions (created_at desc);
create index if not exists submissions_status_idx on public.submissions (status);
create index if not exists submissions_email_idx on public.submissions (email);

create table if not exists public.site_content (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Grants (row-level security below decides what each role can actually touch)
-- ---------------------------------------------------------------------------
grant usage on schema public to anon, authenticated, service_role;
grant select, insert, update, delete on
  public.profiles, public.services, public.posts, public.submissions, public.site_content
  to anon, authenticated, service_role;

-- ---------------------------------------------------------------------------
-- Admin check used by every policy
-- ---------------------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.role = 'admin'
  );
$$;

grant execute on function public.is_admin() to anon, authenticated, service_role;

-- Promote a user to admin by email. Run from the SQL Editor if you created the
-- admin user in Dashboard → Authentication → Users instead of with the script.
--   select public.make_admin('you@example.com');
create or replace function public.make_admin(user_email text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, role)
  select id, 'admin' from auth.users where lower(email) = lower(user_email)
  on conflict (id) do update set role = 'admin';

  if not found then
    raise exception 'No user found with the email address: %', user_email;
  end if;
end;
$$;

revoke execute on function public.make_admin(text) from public, anon, authenticated;

-- ---------------------------------------------------------------------------
-- Triggers: keep updated_at fresh, create a profile for every new user
-- ---------------------------------------------------------------------------
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_updated_at on public.services;
create trigger set_updated_at before update on public.services
  for each row execute function public.handle_updated_at();

drop trigger if exists set_updated_at on public.posts;
create trigger set_updated_at before update on public.posts
  for each row execute function public.handle_updated_at();

drop trigger if exists set_updated_at on public.submissions;
create trigger set_updated_at before update on public.submissions
  for each row execute function public.handle_updated_at();

drop trigger if exists set_updated_at on public.site_content;
create trigger set_updated_at before update on public.site_content
  for each row execute function public.handle_updated_at();

-- Users created by `npm run admin:create` carry role=admin in their metadata
-- and become admins automatically. Everyone else starts as "member".
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, role)
  values (
    new.id,
    case when coalesce(new.raw_app_meta_data ->> 'role', '') = 'admin' then 'admin' else 'member' end
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

revoke execute on function public.handle_updated_at() from public, anon, authenticated;
revoke execute on function public.handle_new_user() from public, anon, authenticated;

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.services enable row level security;
alter table public.posts enable row level security;
alter table public.submissions enable row level security;
alter table public.site_content enable row level security;

-- profiles: users can only see their own row
drop policy if exists "profiles: read own row" on public.profiles;
create policy "profiles: read own row" on public.profiles
  for select using (auth.uid() = id);

-- services: public sees active ones, admins see and change everything
drop policy if exists "services: public read" on public.services;
create policy "services: public read" on public.services
  for select using (is_active = true);

drop policy if exists "services: admin manage" on public.services;
create policy "services: admin manage" on public.services
  for all using (public.is_admin()) with check (public.is_admin());

-- posts: public sees published posts only
drop policy if exists "posts: public read published" on public.posts;
create policy "posts: public read published" on public.posts
  for select using (status = 'published');

drop policy if exists "posts: admin manage" on public.posts;
create policy "posts: admin manage" on public.posts
  for all using (public.is_admin()) with check (public.is_admin());

-- submissions: anyone can send a lead, but only as a fresh "new" row.
-- Only admins can read, edit or delete them.
drop policy if exists "submissions: public insert" on public.submissions;
create policy "submissions: public insert" on public.submissions
  for insert to anon, authenticated
  with check (status = 'new' and is_read = false and notes = '');

drop policy if exists "submissions: admin manage" on public.submissions;
create policy "submissions: admin manage" on public.submissions
  for all using (public.is_admin()) with check (public.is_admin());

-- site content: everyone can read, only admins can change
drop policy if exists "site_content: public read" on public.site_content;
create policy "site_content: public read" on public.site_content
  for select using (true);

drop policy if exists "site_content: admin manage" on public.site_content;
create policy "site_content: admin manage" on public.site_content
  for all using (public.is_admin()) with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- Storage: public bucket for images uploaded from the admin panel
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'media',
  'media',
  true,
  8388608,
  array['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/avif']
)
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "media: public read" on storage.objects;
create policy "media: public read" on storage.objects
  for select using (bucket_id = 'media');

drop policy if exists "media: admin insert" on storage.objects;
create policy "media: admin insert" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'media' and public.is_admin());

drop policy if exists "media: admin update" on storage.objects;
create policy "media: admin update" on storage.objects
  for update to authenticated
  using (bucket_id = 'media' and public.is_admin());

drop policy if exists "media: admin delete" on storage.objects;
create policy "media: admin delete" on storage.objects
  for delete to authenticated
  using (bucket_id = 'media' and public.is_admin());
