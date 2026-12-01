-- Run once on a database created before named timers and editable presenter notes existed. Safe to re-run.
alter table public.ciputra_state
  add column if not exists timer_label text;
-- seconds left while a picked timer waits to start or is paused; null while it runs
alter table public.ciputra_state
  add column if not exists timer_seconds integer check (timer_seconds >= 0);

create table if not exists public.ciputra_timers (
  id uuid primary key default gen_random_uuid(),
  label text not null check (char_length(label) between 1 and 40),
  minutes smallint not null check (minutes between 1 and 120),
  created_at timestamptz not null default now()
);
alter table public.ciputra_timers enable row level security;
revoke all on public.ciputra_timers from anon, authenticated;

insert into public.ciputra_timers (label, minutes, created_at)
select label, minutes, now() + make_interval(secs => position)
from (values ('Creating teams', 3, 1), ('Quiz', 2, 2), ('Mini hackathon', 40, 3), ('Pitch', 1, 4), ('Break', 5, 5))
  as preset (label, minutes, position)
where not exists (select 1 from public.ciputra_timers);

-- key is "slide:<slideId>" for speaker notes and "question:<slideId>:<questionId>" for question notes
create table if not exists public.ciputra_notes (
  key text primary key check (char_length(key) between 1 and 140),
  body text not null check (char_length(body) <= 4000),
  updated_at timestamptz not null default now()
);
alter table public.ciputra_notes enable row level security;
revoke all on public.ciputra_notes from anon, authenticated;

-- timers and notes are presenter prep, not student data, so the purge keeps them
create or replace function public.ciputra_purge() returns void
language plpgsql set search_path = public as $$
begin
  update public.ciputra_state set
    phase = 'slides', screen = 'slide', slide_index = 0, slide_step = 0, max_slide_reached = 0, submissions_open = true, hackathon_visible = false,
    pitching_team_id = null, is_revealed = false, hackathon_ends_at = null, timer_label = null, timer_seconds = null, best_prompt = null,
    session_code = null, joining_open = true, updated_at = now()
  where id = 1;
  delete from public.ciputra_judge_scores;
  delete from public.ciputra_pitch_votes;
  delete from public.ciputra_submissions;
  delete from public.ciputra_files;
  delete from public.ciputra_folders;
  delete from public.ciputra_quiz_answers;
  delete from public.ciputra_poll_votes;
  delete from public.ciputra_polls;
  delete from public.ciputra_students;
  delete from public.ciputra_teams;
  delete from public.ciputra_sessions;
  delete from public.ciputra_rate_limits;
end
$$;
