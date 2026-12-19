-- Apply once to an existing LLCT Supabase project created with 001_init.sql.
alter table public.candidates
  add column if not exists phone text not null default '';
