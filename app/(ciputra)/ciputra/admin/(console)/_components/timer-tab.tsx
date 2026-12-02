"use client"

import type { SessionState } from "@/lib/ciputra/session"

import { ProjectorBar } from "./projector-bar"
import { RunningTimerPanel } from "./running-timer-panel"
import { TimersPanel } from "./timers-panel"

type Props = {
  state: SessionState
  serverNow: string
}

export function TimerTab({ state, serverNow }: Props) {
  return (
    <>
      <ProjectorBar target="timer" current={state.screen} />
      <RunningTimerPanel state={state} serverNow={serverNow} />
      <TimersPanel pickedLabel={state.timerLabel} />
    </>
  )
}
