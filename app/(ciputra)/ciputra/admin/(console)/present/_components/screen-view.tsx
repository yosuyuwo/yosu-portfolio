"use client"

import type { Screen, SessionState } from "@/lib/ciputra/session"

import { ProjectorCanvas } from "../../_components/projector-canvas"
import { JoinScreen } from "./join-screen"
import { PitchScreen } from "./pitch-screen"
import { ResultsScreen } from "./results-screen"
import { TimerScreen } from "./timer-screen"

type Props = {
  screen: Exclude<Screen, "slide">
  state: SessionState
  sessionCode: string | null
  serverNow: string
  siteHost: string
}

export function ScreenView({
  screen,
  state,
  sessionCode,
  serverNow,
  siteHost,
}: Props) {
  return (
    <ProjectorCanvas
      timer={screen === "timer" ? null : state}
      serverNow={serverNow}
    >
      <ScreenBody
        screen={screen}
        state={state}
        sessionCode={sessionCode}
        serverNow={serverNow}
        siteHost={siteHost}
      />
    </ProjectorCanvas>
  )
}

function ScreenBody({
  screen,
  state,
  sessionCode,
  serverNow,
  siteHost,
}: Props) {
  if (screen === "join" || screen === "teams") {
    return (
      <JoinScreen view={screen} siteHost={siteHost} sessionCode={sessionCode} />
    )
  }
  if (screen === "timer") {
    return <TimerScreen state={state} serverNow={serverNow} />
  }
  if (screen === "pitch") {
    return <PitchScreen pitchingTeamId={state.pitchingTeamId} />
  }
  return <ResultsScreen />
}
