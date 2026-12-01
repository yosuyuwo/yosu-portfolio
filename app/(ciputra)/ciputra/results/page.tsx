import type { Metadata } from "next"

import { requireRequestSite } from "@/server/ciputra/site"

import { LiveSync } from "../_components/live-sync"
import { ResultsView } from "../_components/results-view"

export const metadata: Metadata = { title: "Results" }

export default async function ResultsPage() {
  const site = await requireRequestSite()
  return (
    <main>
      <LiveSync site={site} />
      <ResultsView />
    </main>
  )
}
