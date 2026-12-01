-- Run once on a database created before timers had a subtitle and a slide tone. Safe to re-run.
alter table public.ciputra_timers
  add column if not exists subtitle text check (char_length(subtitle) <= 120);
alter table public.ciputra_timers
  add column if not exists tone text not null default 'brand'
  check (tone in ('paper', 'ink', 'brand', 'hire', 'blue', 'violet', 'amber', 'rose'));

-- the picked timer's look is copied onto the state, like its label, so the projector needs one read
alter table public.ciputra_state
  add column if not exists timer_id uuid references public.ciputra_timers (id) on delete set null;
alter table public.ciputra_state
  add column if not exists timer_subtitle text;
alter table public.ciputra_state
  add column if not exists timer_tone text;

update public.ciputra_timers
set label = 'Build', minutes = 35,
  subtitle = 'Kerjakan langkahnya bareng timmu. Simpan brief dan catatan di Files.'
where label = 'Mini hackathon';

insert into public.ciputra_timers (label, minutes, subtitle, created_at)
select 'Submit', 5, 'Rapikan halamanmu, lalu kirim prompt terbaik dan semua link chat di tab Hackathon.',
  coalesce((select created_at from public.ciputra_timers where label = 'Build' limit 1), now()) + interval '1 millisecond'
where not exists (select 1 from public.ciputra_timers where label = 'Submit');

update public.ciputra_timers
set subtitle = '1 menit per tim. Sebutin bagian mana yang dibantu AI.'
where label = 'Pitch' and subtitle is null;

create or replace function public.ciputra_purge() returns void
language plpgsql set search_path = public as $$
begin
  update public.ciputra_state set
    phase = 'slides', screen = 'slide', slide_index = 0, slide_step = 0, max_slide_reached = 0, submissions_open = true, hackathon_visible = false,
    pitching_team_id = null, is_revealed = false, hackathon_ends_at = null, timer_label = null, timer_seconds = null,
    timer_id = null, timer_subtitle = null, timer_tone = null, best_prompt = null,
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
