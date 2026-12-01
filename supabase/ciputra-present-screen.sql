-- Run once on a database created before the present screen existed. Safe to re-run.
alter table public.ciputra_state
  add column if not exists screen text not null default 'slide' check (screen in ('slide', 'join', 'teams', 'timer', 'pitch', 'results'));

create or replace function public.ciputra_purge() returns void
language plpgsql set search_path = public as $$
begin
  update public.ciputra_state set
    phase = 'slides', screen = 'slide', slide_index = 0, slide_step = 0, max_slide_reached = 0, submissions_open = true, hackathon_visible = false,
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
