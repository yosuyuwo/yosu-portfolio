import type { SessionState } from "@/lib/ciputra/session"
import { cn } from "@/lib/utils"

import { SLIDE_TONE_CLASS } from "../_lib/slide-tone"
import { Countdown } from "./countdown"

const WARNING_SECONDS = 60

export type TimerState = Pick<
  SessionState,
  "timerLabel" | "timerEndsAt" | "timerSeconds" | "timerTone"
>

export function hasTimer(
  state: Pick<TimerState, "timerEndsAt" | "timerSeconds">
): boolean {
  return Boolean(state.timerEndsAt) || state.timerSeconds !== null
}

type Props = {
  timer: TimerState
  serverNow: string
  className?: string
}

/** Sits in the bottom-right of a stage; sized against the nearest `@container`. */
export function TimerBadge({ timer, serverNow, className }: Props) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute right-[2.4cqw] bottom-[2.4cqw] z-10 flex animate-in flex-col gap-[0.3cqw] squircle-lg bg-background px-[1.6cqw] py-[1.1cqw] text-foreground shadow-[0_0.6cqw_2cqw_-0.8cqw_oklch(0_0_0/0.45)] ring-1 ring-foreground/10 duration-normal fade-in-0",
        SLIDE_TONE_CLASS[timer.timerTone],
        className
      )}
    >
      <span className="max-w-[18cqw] truncate text-[0.9cqw] font-medium text-muted-foreground">
        {timer.timerLabel ?? "Timer"}
      </span>
      <Countdown
        endsAt={timer.timerEndsAt}
        pausedSeconds={timer.timerSeconds}
        serverNow={serverNow}
        warningSeconds={timer.timerTone === "hire" ? 0 : WARNING_SECONDS}
        className="text-[3.2cqw] leading-none font-semibold tracking-[-0.05em]"
      />
    </div>
  )
}
