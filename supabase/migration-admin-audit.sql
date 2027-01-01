-- QuickCV.cv — admin audit log. Run once in Supabase SQL Editor.
-- Written by /api/admin after every circular/settings change.
-- RLS: admins may read + insert only. No update/delete policy exists, so
-- rows are append-only even for admins (service role/dashboard aside).

create table if not exists public.admin_audit_log (
  id uuid primary key default gen_random_uuid(),
  actor_email text not null,
  action text not null,
  detail jsonb not null default '{}'::jsonb,
  ip text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists admin_audit_log_created_idx
  on public.admin_audit_log (created_at desc);

alter table public.admin_audit_log enable row level security;

drop policy if exists "admin_audit_log admin read" on public.admin_audit_log;
create policy "admin_audit_log admin read"
  on public.admin_audit_log for select
  using (public.is_quickcv_admin());

drop policy if exists "admin_audit_log admin insert" on public.admin_audit_log;
create policy "admin_audit_log admin insert"
  on public.admin_audit_log for insert
  with check (public.is_quickcv_admin());

-- Pin search_path on the admin check used by every admin RLS policy.
alter function public.is_quickcv_admin() set search_path = public, pg_temp;
