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
  is_public boolean not null default true,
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
