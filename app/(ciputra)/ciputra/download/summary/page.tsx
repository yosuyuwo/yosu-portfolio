import type { Metadata } from "next"
import { notFound, redirect } from "next/navigation"

import { TEAM_PATH } from "@/lib/ciputra/presenter"
import { submissionCopy } from "@/lib/ciputra/submission-copy"
import { getCiputraDb } from "@/server/ciputra/db"
import { requireRequestSite } from "@/server/ciputra/site"
import { loadTeamSummary } from "@/server/ciputra/team-summary"

import { PrintToolbar } from "../_components/print-toolbar"
import { requireHandoutViewer } from "../_lib/require-handout-viewer"
import { TeamSummarySheet } from "./_components/team-summary-sheet"

export const metadata: Metadata = { title: "Hackathon summary" }

const A4_PAGE = "@page{size:A4;margin:14mm}"
const UUID = /^[0-9a-f-]{36}$/i

type Props = {
  searchParams: Promise<{ team?: string | string[] }>
}

export default async function SummaryDownloadPage({ searchParams }: Props) {
  const viewer = await requireHandoutViewer()
  const { team } = await searchParams
  const teamId = viewer.kind === "student" ? viewer.teamId : team
  if (viewer.kind === "student" && !teamId) redirect(TEAM_PATH)
  if (typeof teamId !== "string" || !UUID.test(teamId)) notFound()

  const site = await requireRequestSite()
  const summary = await loadTeamSummary(getCiputraDb(site), teamId)
  if (!summary) notFound()

  return (
    <>
      <style>{A4_PAGE}</style>
      <PrintToolbar title={`${summary.team.name}: hackathon summary`} />
      <TeamSummarySheet summary={summary} copy={submissionCopy(site)} />
    </>
  )
}
