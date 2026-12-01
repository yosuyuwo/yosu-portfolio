-- Run once on a database created while teams still had join codes.
alter table public.ciputra_teams drop column if exists code;
