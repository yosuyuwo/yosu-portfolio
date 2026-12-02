-- The submission follows the brief slide: bisnis (problem), pembeli (target_country), pembeda, fakta, feel. Run after ciputra-uc.sql.
alter table uc.ciputra_submissions
  add column if not exists differentiator text not null default '',
  add column if not exists facts text not null default '',
  add column if not exists feel text not null default '';
