import "server-only"

import type { SubmissionFields } from "@/lib/ciputra/schemas"

import type { CiputraDb } from "./db"
import { unwrap, unwrapMaybe } from "./procedures"
import { signedDownloadUrls } from "./storage"
import { toSubmissionFields } from "./submissions"

export type SummaryFile = {
  id: string
  name: string
  mime: string | null
  url: string | null
}

export type SummaryNote = { id: string; name: string; body: string }

export type TeamSummary = {
  team: { id: string; name: string; mascot: string | null }
  members: readonly string[]
  fields: SubmissionFields | null
  files: readonly SummaryFile[]
  notes: readonly SummaryNote[]
}

export async function loadTeamSummary(
  db: CiputraDb,
  teamId: string
): Promise<TeamSummary | null> {
  const [team, members, submission, files] = await Promise.all([
    db
      .from("ciputra_teams")
      .select("id, name, mascot")
      .eq("id", teamId)
      .maybeSingle(),
    db
      .from("ciputra_students")
      .select("name")
      .eq("team_id", teamId)
      .order("created_at"),
    db
      .from("ciputra_submissions")
      .select("*")
      .eq("team_id", teamId)
      .maybeSingle(),
    db
      .from("ciputra_files")
      .select("id, kind, name, mime, storage_path, body, is_ready")
      .eq("team_id", teamId)
      .order("created_at"),
  ])
  const teamRow = unwrapMaybe("load summary team", team)
  if (!teamRow) return null

  const fileRows = unwrap("load summary files", files)
  const uploads = fileRows.filter(
    (file) => file.kind === "upload" && file.is_ready
  )
  const urls = await signedDownloadUrls(
    db,
    uploads.flatMap((file) => (file.storage_path ? [file.storage_path] : []))
  )
  const submissionRow = unwrapMaybe("load summary submission", submission)

  return {
    team: teamRow,
    members: unwrap("load summary members", members).map((row) => row.name),
    fields: submissionRow ? toSubmissionFields(submissionRow) : null,
    files: uploads.map((file) => ({
      id: file.id,
      name: file.name,
      mime: file.mime,
      url: file.storage_path ? (urls.get(file.storage_path) ?? null) : null,
    })),
    notes: fileRows
      .filter((file) => file.kind === "note" && file.body.trim())
      .map((file) => ({ id: file.id, name: file.name, body: file.body })),
  }
}
