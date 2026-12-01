-- Run once on a database created before each session code kept its own deck progress. Safe to re-run.
create table if not exists public.ciputra_sessions (
  code text primary key check (code ~ '^[A-Z0-9]{4,8}$'),
  slide_index integer not null default 0 check (slide_index >= 0),
  slide_step integer not null default 0 check (slide_step >= 0),
  max_slide_reached integer not null default 0 check (max_slide_reached >= 0),
  screen text not null default 'slide' check (screen in ('slide', 'join', 'teams', 'timer', 'pitch', 'results')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.ciputra_sessions enable row level security;
revoke all on public.ciputra_sessions from anon, authenticated;

alter table public.ciputra_state
  add column if not exists joining_open boolean not null default true;

alter table public.ciputra_students
  add column if not exists session_code text;
create index if not exists ciputra_students_session_idx on public.ciputra_students (session_code);

alter table public.ciputra_polls
  add column if not exists session_code text not null default '';

insert into public.ciputra_sessions (code, slide_index, slide_step, max_slide_reached, screen)
select session_code, slide_index, slide_step, max_slide_reached, screen
from public.ciputra_state
where id = 1 and session_code is not null
on conflict (code) do nothing;

update public.ciputra_students
set session_code = (select session_code from public.ciputra_state where id = 1)
where session_code is null;

update public.ciputra_polls
set session_code = coalesce((select session_code from public.ciputra_state where id = 1), '')
where session_code = '';

alter table public.ciputra_polls drop constraint if exists ciputra_polls_pkey;
alter table public.ciputra_polls add primary key (session_code, slide_id);

create or replace function public.ciputra_purge() returns void
language plpgsql set search_path = public as $$
begin
  update public.ciputra_state set
    phase = 'slides', screen = 'slide', slide_index = 0, slide_step = 0, max_slide_reached = 0, submissions_open = true, hackathon_visible = false,
    pitching_team_id = null, is_revealed = false, hackathon_ends_at = null, best_prompt = null,
    session_code = null, joining_open = true, updated_at = now()
  where id = 1;
  delete from public.ciputra_judge_scores;
  delete from public.ciputra_pitch_votes;
  delete from public.ciputra_submissions;
  delete from public.ciputra_files;
  delete from public.ciputra_folders;
  delete from public.ciputra_poll_votes;
  delete from public.ciputra_polls;
  delete from public.ciputra_students;
  delete from public.ciputra_teams;
  delete from public.ciputra_sessions;
  delete from public.ciputra_rate_limits;
end
$$;
