"use client"

import type { SessionState } from "@/lib/ciputra/session"

import { Countdown } from "../../../_components/countdown"
import { hasTimer } from "../../../_components/timer-badge"
import { Panel } from "./panel"
import { TimerControls } from "./timer-controls"

const WARNING_SECONDS = 60

type Props = {
  state: Pick<SessionState, "timerLabel" | "timerEndsAt" | "timerSeconds">
  serverNow: string
}

export function RunningTimerPanel({ state, serverNow }: Props) {
  if (!hasTimer(state)) {
    return (
      <Panel title="Current timer">
        <p className="text-sm text-muted-foreground">
          Pick a timer below. It waits until you press Start, and shows in the
          corner of every projector screen until you clear it.
        </p>
      </Panel>
    )
  }

  return (
    <Panel title={state.timerLabel ?? "Current timer"}>
      <Countdown
        endsAt={state.timerEndsAt}
        pausedSeconds={state.timerSeconds}
        serverNow={serverNow}
        warningSeconds={WARNING_SECONDS}
        className="text-6xl"
      />
      <TimerControls state={state} />
    </Panel>
  )
}
