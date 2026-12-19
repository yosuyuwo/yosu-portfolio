"use client"

// two quick steps up in a row suggest someone heading back, so the logo briefly shows that it goes to the top.

import { useEffect, useRef, useState } from "react"

const STEPS_UP = 2
const RUN_GAP_MS = 4000
const SHOW_MS = 1600
// from the first work, the intro is only one step away
const MIN_INDEX = 2

export type DeckStep = {
  direction: number
  target: number
  isJump: boolean
}

export function useBackHint(): {
  isHinting: boolean
  trackStep: (step: DeckStep) => void
} {
  const [isHinting, setHinting] = useState(false)
  const runRef = useRef({ count: 0, at: 0 })
  const timerRef = useRef(0)

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  function trackStep({ direction, target, isJump }: DeckStep) {
    window.clearTimeout(timerRef.current)
    setHinting(false)
    if (isJump || direction > 0) {
      runRef.current = { count: 0, at: 0 }
      return
    }
    const now = performance.now()
    const { count, at } = runRef.current
    const next = now - at < RUN_GAP_MS ? count + 1 : 1
    runRef.current = { count: next, at: now }
    if (next !== STEPS_UP || target < MIN_INDEX) return
    setHinting(true)
    timerRef.current = window.setTimeout(() => setHinting(false), SHOW_MS)
  }

  return { isHinting, trackStep }
}
