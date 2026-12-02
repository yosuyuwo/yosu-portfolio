"use client"

import { RevealPanel } from "./reveal-panel"
import { ScreenPage } from "./screen-page"
import { VotesPanel } from "./votes-panel"

export function ResultsPageView({ siteHost }: { siteHost: string }) {
  return (
    <ScreenPage
      screen="results"
      siteHost={siteHost}
      tabLabel="Results"
      below={<VotesPanel />}
    >
      {({ state }) => <RevealPanel isRevealed={state.isRevealed} />}
    </ScreenPage>
  )
}
