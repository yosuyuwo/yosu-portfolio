"use client"

import NumberFlow, { NumberFlowGroup } from "@number-flow/react"
import { useEffect, useState } from "react"

import { cn } from "@/lib/utils"

const TICK_MS = 1000
const DEFAULT_WARNING_SECONDS = 5 * 60
const TWO_DIGITS = { minimumIntegerDigits: 2 } as const

type Props = {
  endsAt: string | null
  /** Seconds left on a timer that is picked or paused rather than running. */
  pausedSeconds?: number | null
  serverNow: string
  warningSeconds?: number
  className?: string
}

export function Countdown({
  endsAt,
  pausedSeconds = null,
  serverNow,
  warningSeconds = DEFAULT_WARNING_SECONDS,
  className,
}: Props) {
  const [now, setNow] = useState(() => Date.now())
  // keeps the countdown honest when a phone's clock is off
  const [skewMs] = useState(() => new Date(serverNow).getTime() - Date.now())

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), TICK_MS)
    return () => clearInterval(id)
  }, [])

  const remaining = endsAt
    ? Math.max(
        0,
        Math.round((new Date(endsAt).getTime() - (now + skewMs)) / 1000)
      )
    : pausedSeconds
  if (remaining === null) return null
  const isRunning = Boolean(endsAt)
  const isDone = isRunning && remaining === 0

  return (
    <span
      role="timer"
      aria-live="off"
      data-done={isDone || undefined}
      className={cn(
        "font-mono tabular-nums",
        isRunning && remaining <= warningSeconds && "text-hire",
        className
      )}
    >
      {isDone ? (
        "Time's up"
      ) : (
        <NumberFlowGroup>
          <NumberFlow value={Math.floor(remaining / 60)} />
          <span>:</span>
          <NumberFlow
            value={remaining % 60}
            format={TWO_DIGITS}
            digits={{ 1: { max: 5 } }}
          />
        </NumberFlowGroup>
      )}
    </span>
  )
}
