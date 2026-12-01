-- Ciputra session tables. Setup: docs/guides/ciputra-setup.md. Access model: docs/adr/0002-ciputra-server-only-data-access.md

create table public.ciputra_state (
  id smallint primary key default 1 check (id = 1),
  phase text not null default 'slides' check (phase in ('slides', 'hackathon', 'pitching', 'reveal')),
  screen text not null default 'slide' check (screen in ('slide', 'join', 'teams', 'timer', 'pitch', 'results')),
  slide_index integer not null default 0 check (slide_index >= 0),
  slide_step integer not null default 0 check (slide_step >= 0),
  max_slide_reached integer not null default 0 check (max_slide_reached >= 0),
  submissions_open boolean not null default true,
  hackathon_visible boolean not null default false,
  pitching_team_id uuid,
  is_revealed boolean not null default false,
  hackathon_ends_at timestamptz,
  best_prompt text,
  session_code text check (session_code ~ '^[A-Z0-9]{4,8}$'),
  joining_open boolean not null default true,
  updated_at timestamptz not null default now()
);
insert into public.ciputra_state (id) values (1) on conflict do nothing;

-- deck progress per session code; ciputra_state's slide columns only apply when no code is set
create table public.ciputra_sessions (
  code text primary key check (code ~ '^[A-Z0-9]{4,8}$'),
  slide_index integer not null default 0 check (slide_index >= 0),
  slide_step integer not null default 0 check (slide_step >= 0),
  max_slide_reached integer not null default 0 check (max_slide_reached >= 0),
  screen text not null default 'slide' check (screen in ('slide', 'join', 'teams', 'timer', 'pitch', 'results')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.ciputra_teams (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 40),
  mascot text unique,
  created_at timestamptz not null default now()
);

alter table public.ciputra_state
  add constraint ciputra_state_pitching_team_fk
  foreign key (pitching_team_id) references public.ciputra_teams (id) on delete set null;

create table public.ciputra_students (
  id uuid primary key default gen_random_uuid(),
  team_id uuid references public.ciputra_teams (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 40),
  color text not null,
  token_hash text not null unique,
  session_code text,
  created_at timestamptz not null default now()
);
create index ciputra_students_team_idx on public.ciputra_students (team_id);
create index ciputra_students_session_idx on public.ciputra_students (session_code);

create table public.ciputra_polls (
  session_code text not null default '',
  slide_id text not null,
  is_open boolean not null default false,
  show_results boolean not null default false,
  opened_at timestamptz,
  primary key (session_code, slide_id)
);

create table public.ciputra_poll_votes (
  slide_id text not null,
  student_id uuid not null references public.ciputra_students (id) on delete cascade,
  choice text not null check (choice ~ '^[a-z0-9-]{1,30}$'),
  updated_at timestamptz not null default now(),
  primary key (slide_id, student_id)
);

create table public.ciputra_quiz_answers (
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

create table public.ciputra_folders (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references public.ciputra_teams (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 60),
  created_at timestamptz not null default now(),
  unique (team_id, name)
);

create table public.ciputra_files (
  id uuid primary key default gen_random_uuid(),
  team_id uuid not null references public.ciputra_teams (id) on delete cascade,
  folder_id uuid references public.ciputra_folders (id) on delete cascade,
  kind text not null check (kind in ('upload', 'note')),
  name text not null check (char_length(name) between 1 and 120),
  storage_path text unique,
  mime text,
  size integer,
  is_ready boolean not null default false,
  body text not null default '',
  version integer not null default 0,
  created_by uuid references public.ciputra_students (id) on delete set null,
  updated_by uuid references public.ciputra_students (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (kind = 'note' or storage_path is not null)
);
create index ciputra_files_team_idx on public.ciputra_files (team_id, folder_id);

create table public.ciputra_submissions (
  team_id uuid primary key references public.ciputra_teams (id) on delete cascade,
  company_name text not null,
  problem text not null,
  target_country text not null,
  pricing text not null,
  pitch_script text not null default '',
  share_links text[] not null default '{}',
  pitch_file_id uuid references public.ciputra_files (id) on delete set null,
  logo_file_id uuid references public.ciputra_files (id) on delete set null,
  poster_file_id uuid references public.ciputra_files (id) on delete set null,
  slides_file_id uuid references public.ciputra_files (id) on delete set null,
  screenshot_file_ids uuid[] not null default '{}',
  best_prompt text not null default '',
  updated_by uuid references public.ciputra_students (id) on delete set null,
  updated_at timestamptz not null default now()
);

create table public.ciputra_judge_scores (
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

create table public.ciputra_pitch_votes (
  team_id uuid not null references public.ciputra_teams (id) on delete cascade,
  student_id uuid not null references public.ciputra_students (id) on delete cascade,
  idea smallint not null check (idea between 1 and 5),
  moodboard smallint not null check (moodboard between 1 and 5),
  pitch smallint not null check (pitch between 1 and 5),
  updated_at timestamptz not null default now(),
  primary key (team_id, student_id)
);

-- Second line of defence behind the tRPC check: a student's vote for their own team never lands.
create or replace function public.ciputra_block_own_team_vote() returns trigger
language plpgsql set search_path = public as $$
begin
  if exists (select 1 from public.ciputra_students s where s.id = new.student_id and s.team_id = new.team_id) then
    raise exception 'students cannot vote for their own team' using errcode = 'check_violation';
  end if;
  return new;
end
$$;

create trigger ciputra_pitch_votes_own_team
  before insert or update on public.ciputra_pitch_votes
  for each row execute function public.ciputra_block_own_team_vote();

create table public.ciputra_rate_limits (
  key text primary key,
  count integer not null,
  window_start timestamptz not null
);

-- Atomic fixed-window counter, shared by every serverless instance. Returns false once over the limit.
create or replace function public.ciputra_hit_rate_limit(p_key text, p_max integer, p_window_seconds integer)
returns boolean language plpgsql set search_path = public as $$
declare
  current_count integer;
begin
  insert into public.ciputra_rate_limits as r (key, count, window_start)
  values (p_key, 1, now())
  on conflict (key) do update set
    count = case when r.window_start < now() - make_interval(secs => p_window_seconds) then 1 else r.count + 1 end,
    window_start = case when r.window_start < now() - make_interval(secs => p_window_seconds) then now() else r.window_start end
  returning count into current_count;
  return current_count <= p_max;
end
$$;

-- Clears every session row and resets the live state. Storage objects are removed by the app first.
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

alter table public.ciputra_state enable row level security;
alter table public.ciputra_sessions enable row level security;
alter table public.ciputra_teams enable row level security;
alter table public.ciputra_students enable row level security;
alter table public.ciputra_polls enable row level security;
alter table public.ciputra_poll_votes enable row level security;
alter table public.ciputra_quiz_answers enable row level security;
alter table public.ciputra_folders enable row level security;
alter table public.ciputra_files enable row level security;
alter table public.ciputra_submissions enable row level security;
alter table public.ciputra_pitch_votes enable row level security;
alter table public.ciputra_judge_scores enable row level security;
alter table public.ciputra_rate_limits enable row level security;

revoke all on public.ciputra_state, public.ciputra_sessions, public.ciputra_teams, public.ciputra_students, public.ciputra_polls,
  public.ciputra_poll_votes, public.ciputra_quiz_answers, public.ciputra_folders, public.ciputra_files, public.ciputra_submissions,
  public.ciputra_pitch_votes, public.ciputra_judge_scores, public.ciputra_rate_limits
  from anon, authenticated;

revoke execute on function public.ciputra_hit_rate_limit(text, integer, integer) from public, anon, authenticated;
revoke execute on function public.ciputra_purge() from public, anon, authenticated;
revoke execute on function public.ciputra_block_own_team_vote() from public, anon, authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'ciputra-files', 'ciputra-files', false, 20971520,
  array[
    'image/png', 'image/jpeg', 'image/webp', 'application/pdf', 'text/plain', 'text/markdown',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ]
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;
