-- Run once to add team quizzes: one answer per team per quiz question, scored by speed. Safe to re-run.
alter table public.ciputra_polls
  add column if not exists opened_at timestamptz;

create table if not exists public.ciputra_quiz_answers (
  session_code text not null default '',
  slide_id text not null,
  question_id text not null default 'q' check (question_id ~ '^[a-z0-9-]{1,20}$'),
  team_id uuid not null references public.ciputra_teams (id) on delete cascade,
  student_id uuid not null references public.ciputra_students (id) on delete cascade,
  choice text not null check (choice ~ '^[a-z0-9-]{1,30}$'),
  points smallint not null check (points between 0 and 100),
  answered_at timestamptz not null default now(),
  primary key (session_code, slide_id, question_id, team_id)
);
-- for a database that ran the earlier one-answer-per-slide version of this script
alter table public.ciputra_quiz_answers
  add column if not exists question_id text not null default 'q' check (question_id ~ '^[a-z0-9-]{1,20}$');
alter table public.ciputra_quiz_answers drop constraint if exists ciputra_quiz_answers_pkey;
alter table public.ciputra_quiz_answers add primary key (session_code, slide_id, question_id, team_id);
alter table public.ciputra_quiz_answers enable row level security;
revoke all on public.ciputra_quiz_answers from anon, authenticated;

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
  delete from public.ciputra_quiz_answers;
  delete from public.ciputra_poll_votes;
  delete from public.ciputra_polls;
  delete from public.ciputra_students;
  delete from public.ciputra_teams;
  delete from public.ciputra_sessions;
  delete from public.ciputra_rate_limits;
end
$$;
revoke execute on function public.ciputra_purge() from public, anon, authenticated;
