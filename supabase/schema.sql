-- QuickCV.cv — Phase 3 schema
-- Run this once in Supabase: SQL Editor -> New query -> paste -> Run.
-- (Dashboard: https://supabase.com/dashboard -> your project -> SQL Editor)

create table if not exists public.cvs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  slug text unique not null,               -- short link: /c/<slug>
  title text not null,
  template text not null default 'professional',
  accent text not null default '#1e3a5f',
  data jsonb not null,                     -- full CVData object from lib/cv.ts
  is_public boolean not null default false,
  views integer not null default 0,          -- view counter for /c/<slug>
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.cvs enable row level security;

-- Anyone (even logged out) can read public CVs; owners can read their own.
drop policy if exists "cvs read public or own" on public.cvs;
create policy "cvs read public or own"
  on public.cvs for select
  using (is_public or auth.uid() = user_id);

drop policy if exists "cvs owner insert" on public.cvs;
create policy "cvs owner insert"
  on public.cvs for insert
  with check (auth.uid() = user_id);

drop policy if exists "cvs owner update" on public.cvs;
create policy "cvs owner update"
  on public.cvs for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "cvs owner delete" on public.cvs;
create policy "cvs owner delete"
  on public.cvs for delete
  using (auth.uid() = user_id);

-- Atomic public view counter (see migration-views.sql for existing projects)
alter table public.cvs add column if not exists views integer not null default 0;

create or replace function public.increment_cv_views(p_slug text)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.cvs
  set views = coalesce(views, 0) + 1
  where slug = p_slug and is_public;
end;
$$;

grant execute on function public.increment_cv_views(text) to anon, authenticated;
