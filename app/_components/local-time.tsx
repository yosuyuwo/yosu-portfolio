"use client"

import NumberFlow, { NumberFlowGroup } from "@number-flow/react"
import { useSyncExternalStore } from "react"

import { getWibParts } from "@/app/_lib/wib-time"

const TICK_MS = 1000
const TWO_DIGITS = { minimumIntegerDigits: 2 } as const
const CLOCK_DIGITS = { 1: { max: 5 } }

// always rolls forward, so 59 turns over to 00 instead of spinning back
function ClockPart({ value }: { value: number }) {
  return (
    <NumberFlow
      value={value}
      format={TWO_DIGITS}
      digits={CLOCK_DIGITS}
      trend={1}
    />
  )
}

function subscribe(onTick: () => void) {
  const id = window.setInterval(onTick, TICK_MS)
  return () => window.clearInterval(id)
}

const getSecond = () => Math.floor(Date.now() / TICK_MS)
const getServerSecond = () => null

export function LocalTime({ className }: { className?: string }) {
  const second = useSyncExternalStore(subscribe, getSecond, getServerSecond)

  if (second === null) return <span className={className}>--:--:-- WIB</span>

  const parts = getWibParts(new Date(second * TICK_MS))

  return (
    <time className={className} aria-label={`Local time ${parts.display} WIB`}>
      <span aria-hidden className="tabular-nums">
        <NumberFlowGroup>
          <ClockPart value={parts.hourNum} />:
          <ClockPart value={parts.minuteNum} />:
          <ClockPart value={parts.secondNum} />
        </NumberFlowGroup>
      </span>{" "}
      WIB
    </time>
  )
}
