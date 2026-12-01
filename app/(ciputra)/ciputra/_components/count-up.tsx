"use client"

import NumberFlow from "@number-flow/react"
import { useEffect, useState } from "react"

import { FILL_DELAY, FILL_SECONDS } from "../_hooks/use-bar-fill"

type Props = {
  value: number
  delay?: number
}

const EASE_OUT_EXPO = "cubic-bezier(0.16, 1, 0.3, 1)"
const SPIN_TIMING = { duration: FILL_SECONDS * 1000, easing: EASE_OUT_EXPO }

export function CountUp({ value, delay = FILL_DELAY }: Props) {
  const [shown, setShown] = useState(0)

  useEffect(() => {
    const isReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    const id = setTimeout(() => setShown(value), isReduced ? 0 : delay * 1000)
    return () => clearTimeout(id)
  }, [value, delay])

  return (
    <NumberFlow
      value={shown}
      spinTiming={SPIN_TIMING}
      className="tabular-nums"
    />
  )
}
