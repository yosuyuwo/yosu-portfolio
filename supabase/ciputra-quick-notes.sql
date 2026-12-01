-- Run once after ciputra-timers-notes.sql. Safe to re-run.
-- free-form presenter notes written on the go, kept through the purge like other presenter prep
create table if not exists public.ciputra_quick_notes (
  id uuid primary key default gen_random_uuid(),
  body text not null check (char_length(body) between 1 and 4000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.ciputra_quick_notes enable row level security;
revoke all on public.ciputra_quick_notes from anon, authenticated;
