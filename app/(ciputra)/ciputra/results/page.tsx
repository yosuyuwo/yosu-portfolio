import type { Metadata } from "next"

import { LiveSync } from "../_components/live-sync"
import { ResultsView } from "../_components/results-view"

export const metadata: Metadata = { title: "Results" }

export default function ResultsPage() {
  return (
    <main>
      <LiveSync />
      <ResultsView />
    </main>
  )
}
