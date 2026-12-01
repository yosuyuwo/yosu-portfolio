import type { SessionState } from "@/lib/ciputra/session"

import { Countdown } from "../../../../_components/countdown"
import { hasTimer } from "../../../../_components/timer-badge"
import {
  TIMER_STAGE_CLOCK,
  TimerStage,
} from "../../../../_components/timer-stage"

const WARNING_SECONDS = 60

type Props = {
  state: Pick<
    SessionState,
    | "timerLabel"
    | "timerSubtitle"
    | "timerTone"
    | "timerEndsAt"
    | "timerSeconds"
  >
  serverNow: string
}

export function TimerScreen({ state, serverNow }: Props) {
  if (!hasTimer(state)) {
    return (
      <TimerStage
        label="Timer"
        subtitle={null}
        tone="paper"
        clock={
          <p className="text-[3cqw] font-semibold tracking-[-0.04em] text-muted-foreground">
            Timer not started
          </p>
        }
      />
    )
  }
  return (
    <TimerStage
      label={state.timerLabel ?? "Timer"}
      subtitle={state.timerSubtitle}
      tone={state.timerTone}
      clock={
        <Countdown
          endsAt={state.timerEndsAt}
          pausedSeconds={state.timerSeconds}
          serverNow={serverNow}
          warningSeconds={state.timerTone === "hire" ? 0 : WARNING_SECONDS}
          className={TIMER_STAGE_CLOCK}
        />
      }
    />
  )
}
