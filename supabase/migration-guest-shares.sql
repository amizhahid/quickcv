-- QuickCV.cv — guest share links (expiry + revoke)
-- Run once in Supabase: SQL Editor -> New query -> paste -> Run.
-- Adds server-backed guest share records. Old #d= hash links keep working (stateless).

create table if not exists public.guest_shares (
  id uuid primary key default gen_random_uuid(),
  payload jsonb not null,
  expires_at timestamptz null,
  revoked_at timestamptz null,
  revoke_token_hash text not null,
  created_at timestamptz not null default now()
);

alter table public.guest_shares enable row level security;
-- No direct table policies: access only via security-definer RPCs below.

create or replace function public.create_guest_share(
  p_payload jsonb,
  p_expires_at timestamptz,
  p_revoke_token_hash text
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_id uuid;
begin
  insert into public.guest_shares (payload, expires_at, revoke_token_hash)
  values (p_payload, p_expires_at, p_revoke_token_hash)
  returning id into v_id;
  return v_id;
end;
$$;

create or replace function public.get_guest_share(p_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  r record;
begin
  select payload, expires_at, revoked_at into r
  from public.guest_shares
  where id = p_id;

  if not found then
    return jsonb_build_object('status', 'not_found');
  end if;
  if r.revoked_at is not null then
    return jsonb_build_object('status', 'revoked');
  end if;
  if r.expires_at is not null and r.expires_at <= now() then
    return jsonb_build_object('status', 'expired');
  end if;
  return jsonb_build_object('status', 'ok', 'payload', r.payload, 'expires_at', r.expires_at);
end;
$$;

create or replace function public.revoke_guest_share(p_id uuid, p_revoke_token_hash text)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_count integer;
begin
  update public.guest_shares
  set revoked_at = now()
  where id = p_id
    and revoke_token_hash = p_revoke_token_hash
    and revoked_at is null;
  get diagnostics v_count = row_count;
  return v_count > 0;
end;
$$;

grant execute on function public.create_guest_share(jsonb, timestamptz, text) to anon, authenticated;
grant execute on function public.get_guest_share(uuid) to anon, authenticated;
grant execute on function public.revoke_guest_share(uuid, text) to anon, authenticated;
