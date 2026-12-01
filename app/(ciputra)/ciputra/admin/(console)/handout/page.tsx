import type { Metadata } from "next"

import { teamSummaryPath } from "@/lib/ciputra/handout"
import { getCiputraDb } from "@/server/ciputra/db"
import { unwrap } from "@/server/ciputra/procedures"
import { requireRequestSite } from "@/server/ciputra/site"

import { DownloadCard, DownloadLink } from "../../../_components/download-card"
import { HandoutDownloads } from "../../../_components/handout-downloads"
import { PageHeader } from "../../../_components/page-header"
import { requirePresenter } from "../_lib/require-presenter"

export const metadata: Metadata = { title: "Handout" }

export default async function AdminHandoutPage() {
  await requirePresenter()
  const teams = unwrap(
    "load handout teams",
    await getCiputraDb(await requireRequestSite())
      .from("ciputra_teams")
      .select("id, name")
      .order("created_at")
  )

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-10">
      <PageHeader
        title="Handout"
        description="Students find the same downloads under Handout in their app; each team gets only its own summary."
      />
      <HandoutDownloads
        summary={
          <DownloadCard
            title="Team summaries"
            description={
              teams.length > 0
                ? "Each team's brand, positioning, pitch, chat links and notes."
                : "No teams yet."
            }
          >
            {teams.map((team) => (
              <DownloadLink
                key={team.id}
                href={teamSummaryPath(team.id)}
                variant="outline"
              >
                {team.name}
              </DownloadLink>
            ))}
          </DownloadCard>
        }
      />
    </main>
  )
}
