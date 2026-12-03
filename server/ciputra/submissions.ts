import "server-only"

import type { SubmissionFields } from "@/lib/ciputra/schemas"

import type { SubmissionRow } from "./database.types"

export function toSubmissionFields(row: SubmissionRow): SubmissionFields {
  return {
    companyName: row.company_name,
    problem: row.problem,
    targetCountry: row.target_country,
    pricing: row.pricing,
    pitchScript: row.pitch_script,
    bestPrompt: row.best_prompt,
    differentiator: row.differentiator,
    facts: row.facts,
    feel: row.feel,
    shareLinks: row.share_links,
    pitchFileId: row.pitch_file_id,
    logoFileId: row.logo_file_id,
    posterFileId: row.poster_file_id,
    slidesFileId: row.slides_file_id,
    screenshotFileIds: row.screenshot_file_ids,
  }
}
