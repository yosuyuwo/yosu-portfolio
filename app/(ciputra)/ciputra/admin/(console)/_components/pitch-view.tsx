"use client"

import { useOverview } from "../_hooks/use-overview"
import { PitchingPanel } from "./pitching-panel"
import { PitchingSubmission } from "./pitching-submission"
import { ScreenPage } from "./screen-page"
import { SubmissionsPanel } from "./submissions-panel"
import { TimerSection } from "./timer-section"

export function PitchView({ siteHost }: { siteHost: string }) {
  const overview = useOverview()
  const pitchingTeamId = overview.data?.state.pitchingTeamId ?? null

  return (
    <ScreenPage
      screen="pitch"
      siteHost={siteHost}
      below={
        <>
          <TimerSection />
          <PitchingSubmission teamId={pitchingTeamId} />
        </>
      }
    >
      {({ state }) => (
        <>
          <SubmissionsPanel isOpen={state.submissionsOpen} />
          <PitchingPanel pitchingTeamId={state.pitchingTeamId} />
        </>
      )}
    </ScreenPage>
  )
}
