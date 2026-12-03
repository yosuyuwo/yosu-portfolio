-- Each student's class feedback, plus their company profile page if they send one. ciputra_purge leaves this table alone: the student link is cleared, the rest stays.
create table if not exists uc.ciputra_student_pages (
  id uuid primary key default gen_random_uuid(),
  student_id uuid unique references uc.ciputra_students (id) on delete set null,
  name text not null,
  company_name text,
  slug text unique,
  html text,
  show_on_blog boolean not null default false,
  fun_rating smallint check (fun_rating between 1 and 5),
  enjoyment text not null default '',
  dragged text not null default '',
  missing text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table uc.ciputra_student_pages enable row level security;
revoke all on uc.ciputra_student_pages from anon, authenticated;
grant all on uc.ciputra_student_pages to service_role;
