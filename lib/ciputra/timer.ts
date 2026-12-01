const SECOND_MS = 1000

/** A timer either runs toward `endsAt`, or waits (picked or paused) with `seconds` left. */
export type TimerClock = {
  endsAt: string | null
  seconds: number | null
}

function secondsUntil(endsAt: string, nowMs: number): number {
  return Math.max(0, Math.round((Date.parse(endsAt) - nowMs) / SECOND_MS))
}

function endAt(nowMs: number, seconds: number): string {
  return new Date(nowMs + seconds * SECOND_MS).toISOString()
}

export function startTimer(clock: TimerClock, nowMs: number): TimerClock {
  if (clock.endsAt || clock.seconds === null) return clock
  return { endsAt: endAt(nowMs, clock.seconds), seconds: null }
}

export function pauseTimer(clock: TimerClock, nowMs: number): TimerClock {
  if (!clock.endsAt) return clock
  return { endsAt: null, seconds: secondsUntil(clock.endsAt, nowMs) }
}

export function adjustTimer(
  clock: TimerClock,
  deltaSeconds: number,
  nowMs: number
): TimerClock {
  if (clock.endsAt) {
    const left = secondsUntil(clock.endsAt, nowMs)
    return {
      endsAt: endAt(nowMs, Math.max(0, left + deltaSeconds)),
      seconds: null,
    }
  }
  if (clock.seconds === null) return clock
  return { endsAt: null, seconds: Math.max(0, clock.seconds + deltaSeconds) }
}
