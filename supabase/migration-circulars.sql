-- QuickCV.cv — admin panel: job circulars + site settings (banner / feature toggles)
-- Run once in Supabase: SQL Editor -> New query -> paste -> Run.
-- Admin = signed-in user whose email is listed in is_quickcv_admin() below.
-- NOTE: admin@quickcv.cv is a Zoho mailbox, not a Supabase login — to use it
-- in /admin, that address must also exist as a Supabase Auth user (or sign in
-- with the Google account zhahid.zuman@gmail.com).

create or replace function public.is_quickcv_admin()
returns boolean
language sql
stable
as $$
  select coalesce(auth.jwt() ->> 'email', '') in (
    'zhahid.zuman@gmail.com',
    'admin@quickcv.cv'
  );
$$;

-- ---------------------------------------------------------------- circulars
create table if not exists public.circulars (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  organization text not null default '',
  category text not null default 'govt'
    check (category in ('bcs', 'bank', 'govt', 'teacher', 'other')),
  deadline date null,
  vacancy text not null default '',
  apply_url text not null default '',
  source_url text not null default '',
  description text not null default '',
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists circulars_published_deadline_idx
  on public.circulars (is_published, deadline);

alter table public.circulars enable row level security;

drop policy if exists "circulars public read" on public.circulars;
create policy "circulars public read"
  on public.circulars for select
  using (is_published or public.is_quickcv_admin());

drop policy if exists "circulars admin insert" on public.circulars;
create policy "circulars admin insert"
  on public.circulars for insert
  with check (public.is_quickcv_admin());

drop policy if exists "circulars admin update" on public.circulars;
create policy "circulars admin update"
  on public.circulars for update
  using (public.is_quickcv_admin())
  with check (public.is_quickcv_admin());

drop policy if exists "circulars admin delete" on public.circulars;
create policy "circulars admin delete"
  on public.circulars for delete
  using (public.is_quickcv_admin());

-- ------------------------------------------------------------- site settings
-- Single row (id = 1): announcement banner + feature toggles (jsonb).
create table if not exists public.site_settings (
  id integer primary key check (id = 1),
  banner_enabled boolean not null default false,
  banner_text text not null default '',
  banner_url text not null default '',
  features jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

insert into public.site_settings (id) values (1)
on conflict (id) do nothing;

alter table public.site_settings enable row level security;

drop policy if exists "site_settings public read" on public.site_settings;
create policy "site_settings public read"
  on public.site_settings for select
  using (true);

drop policy if exists "site_settings admin insert" on public.site_settings;
create policy "site_settings admin insert"
  on public.site_settings for insert
  with check (public.is_quickcv_admin());

drop policy if exists "site_settings admin update" on public.site_settings;
create policy "site_settings admin update"
  on public.site_settings for update
  using (public.is_quickcv_admin())
  with check (public.is_quickcv_admin());
