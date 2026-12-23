-- QuickCV.cv — view counts migration
-- Run once in Supabase: SQL Editor -> New query -> paste -> Run.
-- Adds the `views` counter + an atomic increment function used by /c/<slug>.

alter table public.cvs
  add column if not exists views integer not null default 0;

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
