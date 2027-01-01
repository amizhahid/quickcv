-- Job circular email alerts. Run once in Supabase SQL Editor.
create table if not exists public.job_alerts (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  category text not null default 'all' check (category in ('all','bcs','bank','govt','teacher','other')),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (email, category)
);
alter table public.job_alerts enable row level security;
drop policy if exists "job_alerts anon insert" on public.job_alerts;
create policy "job_alerts anon insert" on public.job_alerts
  for insert to anon, authenticated with check (true);
drop policy if exists "job_alerts admin read" on public.job_alerts;
create policy "job_alerts admin read" on public.job_alerts
  for select to authenticated using (auth.jwt() ->> 'email' = 'zhahid.zuman@gmail.com');
drop policy if exists "job_alerts admin update" on public.job_alerts;
create policy "job_alerts admin update" on public.job_alerts
  for update to authenticated
  using (auth.jwt() ->> 'email' = 'zhahid.zuman@gmail.com')
  with check (auth.jwt() ->> 'email' = 'zhahid.zuman@gmail.com');
notify pgrst, 'reload schema';
