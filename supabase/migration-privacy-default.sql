-- Existing CV visibility choices are preserved; new saves default to private.
alter table public.cvs alter column is_public set default false;
