-- The session site now runs only on UC_URL, from the uc schema. Run after ciputra-uc.sql, which copies these tables.
-- ciputra_auth_* stay in public: Better Auth's presenter logins live there for the uc site too.
drop table if exists
  public.ciputra_judge_scores,
  public.ciputra_pitch_votes,
  public.ciputra_submissions,
  public.ciputra_files,
  public.ciputra_folders,
  public.ciputra_notes,
  public.ciputra_quick_notes,
  public.ciputra_quiz_answers,
  public.ciputra_poll_votes,
  public.ciputra_polls,
  public.ciputra_state,
  public.ciputra_students,
  public.ciputra_teams,
  public.ciputra_sessions,
  public.ciputra_timers,
  public.ciputra_rate_limits;

drop function if exists
  public.ciputra_block_own_team_vote(),
  public.ciputra_hit_rate_limit(text, integer, integer),
  public.ciputra_purge();

-- Then delete the empty ciputra-files bucket in Storage (or storage.deleteBucket): SQL can't delete from storage tables.
