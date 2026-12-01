import "server-only"

import type { JudgeRatings } from "@/lib/ciputra/champion"
import type { SubmissionFields } from "@/lib/ciputra/schemas"

import type { JudgeScoreRow, SubmissionRow } from "./database.types"

export function toSubmissionFields(row: SubmissionRow): SubmissionFields {
  return {
    companyName: row.company_name,
    problem: row.problem,
    targetCountry: row.target_country,
    pricing: row.pricing,
    pitchScript: row.pitch_script,
    bestPrompt: row.best_prompt,
    shareLinks: row.share_links,
    pitchFileId: row.pitch_file_id,
    logoFileId: row.logo_file_id,
    posterFileId: row.poster_file_id,
    slidesFileId: row.slides_file_id,
    screenshotFileIds: row.screenshot_file_ids,
  }
}

export function referencedFileIds(fields: SubmissionFields): string[] {
  const single = [
    fields.pitchFileId,
    fields.logoFileId,
    fields.posterFileId,
    fields.slidesFileId,
  ]
  return [
    ...new Set(
      [...single, ...fields.screenshotFileIds].filter((id): id is string =>
        Boolean(id)
      )
    ),
  ]
}

export function toJudgeRatings(row: JudgeScoreRow): JudgeRatings {
  return {
    idea: row.idea,
    moodboard: row.moodboard,
    pitch: row.pitch,
    efficiency: row.efficiency,
    insight: row.insight,
    accuracy: row.accuracy,
  }
}
