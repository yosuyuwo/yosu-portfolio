-- The prompt is no longer scored; these columns stay only so older deploys keep working. Run after ciputra-uc.sql.
alter table uc.ciputra_judge_scores
  alter column efficiency drop not null,
  alter column insight drop not null,
  alter column accuracy drop not null;
