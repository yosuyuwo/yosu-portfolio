"use client"

// the island tucks away once the page has moved far enough one way without a pause, and is back as soon as the page rests.

import { useCallback, useEffect, useRef, useState } from "react"

// under the deck's back hint (1.6s) plus the bar's own wait, so the bar doesn't start up just to come back
const REST_MS = 1800

export type Tuck = {
  isMinimized: boolean
  restore: () => void
  // `amount` is signed by direction, in the same unit as `limit`
  travel: (amount: number, limit: number) => void
}

export function useTuck(): Tuck {
  const [isMinimized, setMinimized] = useState(false)
  const travelledRef = useRef(0)
  const restTimerRef = useRef(0)

  const restore = useCallback(() => {
    window.clearTimeout(restTimerRef.current)
    travelledRef.current = 0
    setMinimized(false)
  }, [])

  const travel = useCallback(
    (amount: number, limit: number) => {
      const isSameWay = travelledRef.current * amount >= 0
      travelledRef.current = isSameWay ? travelledRef.current + amount : amount
      if (Math.abs(travelledRef.current) >= limit) setMinimized(true)
      window.clearTimeout(restTimerRef.current)
      restTimerRef.current = window.setTimeout(restore, REST_MS)
    },
    [restore]
  )

  useEffect(() => () => window.clearTimeout(restTimerRef.current), [])

  return { isMinimized, restore, travel }
}
