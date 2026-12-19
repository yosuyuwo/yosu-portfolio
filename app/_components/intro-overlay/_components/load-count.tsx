"use client"

import NumberFlow, { continuous } from "@number-flow/react"

// the count moves in tens, so without this the zero never turns
const PLUGINS = [continuous]
const SPIN_TIMING = {
  duration: 450,
  easing: "cubic-bezier(0.16, 1, 0.3, 1)",
}

export function LoadCount({ percent }: { percent: number }) {
  return (
    <div
      data-intro-count
      className="absolute inset-x-0 bottom-[max(1.5rem,env(safe-area-inset-bottom))] text-center text-sm leading-none font-medium text-white md:invisible md:right-8 md:bottom-7 md:left-auto md:text-[clamp(4rem,9vw,8rem)] md:tracking-[-0.05em] md:text-foreground"
    >
      <NumberFlow
        value={percent}
        suffix="%"
        trend={1}
        plugins={PLUGINS}
        spinTiming={SPIN_TIMING}
        transformTiming={SPIN_TIMING}
        className="tabular-nums"
      />
    </div>
  )
}
