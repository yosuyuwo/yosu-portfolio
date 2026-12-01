-- Session host (UC_URL) tables, copied from public.ciputra_*. Run after ciputra.sql and its follow-ups, then ciputra-drop-public.sql.
-- Then add "uc" under Project Settings → Data API → Exposed schemas, or the API can't reach it.
create schema if not exists uc;
grant usage on schema uc to service_role;

create table uc.ciputra_timers (like public.ciputra_timers including all);
create table uc.ciputra_teams (like public.ciputra_teams including all);
create table uc.ciputra_state (like public.ciputra_state including all);
create table uc.ciputra_sessions (like public.ciputra_sessions including all);
create table uc.ciputra_students (like public.ciputra_students including all);
create table uc.ciputra_polls (like public.ciputra_polls including all);
create table uc.ciputra_poll_votes (like public.ciputra_poll_votes including all);
create table uc.ciputra_quiz_answers (like public.ciputra_quiz_answers including all);
create table uc.ciputra_folders (like public.ciputra_folders including all);
create table uc.ciputra_files (like public.ciputra_files including all);
create table uc.ciputra_submissions (like public.ciputra_submissions including all);
create table uc.ciputra_pitch_votes (like public.ciputra_pitch_votes including all);
create table uc.ciputra_judge_scores (like public.ciputra_judge_scores including all);
create table uc.ciputra_notes (like public.ciputra_notes including all);
create table uc.ciputra_quick_notes (like public.ciputra_quick_notes including all);
create table uc.ciputra_rate_limits (like public.ciputra_rate_limits including all);

alter table uc.ciputra_state
  add foreign key (timer_id) references uc.ciputra_timers (id) on delete set null,
  add foreign key (pitching_team_id) references uc.ciputra_teams (id) on delete set null;
alter table uc.ciputra_students add foreign key (team_id) references uc.ciputra_teams (id) on delete cascade;
alter table uc.ciputra_poll_votes add foreign key (student_id) references uc.ciputra_students (id) on delete cascade;
alter table uc.ciputra_quiz_answers
  add foreign key (team_id) references uc.ciputra_teams (id) on delete cascade,
  add foreign key (student_id) references uc.ciputra_students (id) on delete cascade;
alter table uc.ciputra_folders add foreign key (team_id) references uc.ciputra_teams (id) on delete cascade;
alter table uc.ciputra_files
  add foreign key (team_id) references uc.ciputra_teams (id) on delete cascade,
  add foreign key (folder_id) references uc.ciputra_folders (id) on delete cascade,
  add foreign key (created_by) references uc.ciputra_students (id) on delete set null,
  add foreign key (updated_by) references uc.ciputra_students (id) on delete set null;
alter table uc.ciputra_submissions
  add foreign key (team_id) references uc.ciputra_teams (id) on delete cascade,
  add foreign key (updated_by) references uc.ciputra_students (id) on delete set null,
  add foreign key (pitch_file_id) references uc.ciputra_files (id) on delete set null,
  add foreign key (logo_file_id) references uc.ciputra_files (id) on delete set null,
  add foreign key (poster_file_id) references uc.ciputra_files (id) on delete set null,
  add foreign key (slides_file_id) references uc.ciputra_files (id) on delete set null;
alter table uc.ciputra_pitch_votes
  add foreign key (team_id) references uc.ciputra_teams (id) on delete cascade,
  add foreign key (student_id) references uc.ciputra_students (id) on delete cascade;
alter table uc.ciputra_judge_scores add foreign key (team_id) references uc.ciputra_teams (id) on delete cascade;

-- server-only access like public's tables: RLS on, no policies, only service_role gets through
do $$
declare t text;
begin
  for t in select tablename from pg_tables where schemaname = 'uc' loop
    execute format('alter table uc.%I enable row level security', t);
    execute format('revoke all on uc.%I from anon, authenticated', t);
    execute format('grant all on uc.%I to service_role', t);
  end loop;
end $$;

create or replace function uc.ciputra_block_own_team_vote()
returns trigger language plpgsql set search_path = uc as $$
begin
  if exists (select 1 from uc.ciputra_students s where s.id = new.student_id and s.team_id = new.team_id) then
    raise exception 'students cannot vote for their own team' using errcode = 'check_violation';
  end if;
  return new;
end $$;

create trigger ciputra_pitch_votes_own_team
  before insert or update on uc.ciputra_pitch_votes
  for each row execute function uc.ciputra_block_own_team_vote();

create or replace function uc.ciputra_hit_rate_limit(p_key text, p_max integer, p_window_seconds integer)
returns boolean language plpgsql set search_path = uc as $$
declare
  current_count integer;
begin
  insert into uc.ciputra_rate_limits as r (key, count, window_start)
  values (p_key, 1, now())
  on conflict (key) do update set
    count = case when r.window_start < now() - make_interval(secs => p_window_seconds) then 1 else r.count + 1 end,
    window_start = case when r.window_start < now() - make_interval(secs => p_window_seconds) then now() else r.window_start end
  returning count into current_count;
  return current_count <= p_max;
end $$;

create or replace function uc.ciputra_purge()
returns void language plpgsql set search_path = uc as $$
begin
  update uc.ciputra_state set
    phase = 'slides', screen = 'slide', slide_index = 0, slide_step = 0, max_slide_reached = 0, submissions_open = true, hackathon_visible = false,
    pitching_team_id = null, is_revealed = false, hackathon_ends_at = null, timer_label = null, timer_seconds = null,
    timer_id = null, timer_subtitle = null, timer_tone = null, best_prompt = null,
    session_code = null, joining_open = true, updated_at = now()
  where id = 1;
  delete from uc.ciputra_judge_scores;
  delete from uc.ciputra_pitch_votes;
  delete from uc.ciputra_submissions;
  delete from uc.ciputra_files;
  delete from uc.ciputra_folders;
  delete from uc.ciputra_quiz_answers;
  delete from uc.ciputra_poll_votes;
  delete from uc.ciputra_polls;
  delete from uc.ciputra_students;
  delete from uc.ciputra_teams;
  delete from uc.ciputra_sessions;
  delete from uc.ciputra_rate_limits;
end $$;

revoke all on function uc.ciputra_block_own_team_vote(), uc.ciputra_hit_rate_limit(text, integer, integer), uc.ciputra_purge() from public, anon, authenticated;
grant execute on function uc.ciputra_block_own_team_vote(), uc.ciputra_hit_rate_limit(text, integer, integer), uc.ciputra_purge() to service_role;

insert into uc.ciputra_state (id) values (1) on conflict do nothing;

insert into uc.ciputra_timers (label, minutes, subtitle, tone, created_at)
select label, minutes, subtitle, tone, created_at from public.ciputra_timers;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
select 'uc-files', 'uc-files', public, file_size_limit, allowed_mime_types
from storage.buckets where id = 'ciputra-files'
on conflict (id) do nothing;
