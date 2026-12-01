-- Run once on a database created before slide steps, multi-option polls and judge scores existed. Safe to re-run.
alter table public.ciputra_state
  add column if not exists hackathon_visible boolean not null default false;
alter table public.ciputra_state
  add column if not exists slide_step integer not null default 0 check (slide_step >= 0);

alter table public.ciputra_poll_votes drop constraint if exists ciputra_poll_votes_choice_check;
alter table public.ciputra_poll_votes
  add constraint ciputra_poll_votes_choice_check check (choice ~ '^[a-z0-9-]{1,30}$');

alter table public.ciputra_submissions
  add column if not exists best_prompt text not null default '';

alter table public.ciputra_pitch_votes
  add column if not exists moodboard smallint not null default 3 check (moodboard between 1 and 5);
alter table public.ciputra_pitch_votes alter column moodboard drop default;

create table if not exists public.ciputra_judge_scores (
  team_id uuid not null references public.ciputra_teams (id) on delete cascade,
  judge_id uuid not null,
  judge_name text not null,
  idea smallint not null check (idea between 1 and 5),
  moodboard smallint not null check (moodboard between 1 and 5),
  pitch smallint not null check (pitch between 1 and 5),
  efficiency smallint not null check (efficiency between 1 and 5),
  insight smallint not null check (insight between 1 and 5),
  accuracy smallint not null check (accuracy between 1 and 5),
  updated_at timestamptz not null default now(),
  primary key (team_id, judge_id)
);
alter table public.ciputra_judge_scores enable row level security;
revoke all on public.ciputra_judge_scores from anon, authenticated;

create or replace function public.ciputra_purge() returns void
language plpgsql set search_path = public as $$
begin
  update public.ciputra_state set
    phase = 'slides', slide_index = 0, slide_step = 0, max_slide_reached = 0, submissions_open = true, hackathon_visible = false,
    pitching_team_id = null, is_revealed = false, hackathon_ends_at = null, best_prompt = null,
    session_code = null, updated_at = now()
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
  delete from public.ciputra_rate_limits;
end
$$;
