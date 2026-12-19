"use client"

// mounts a panel once the visitor is one step away from it, so the page starts with only the first two.

import { startTransition, useEffect, useState } from "react"

import { preloadPanels } from "../../../_lib/lazy-panels"

const FIRST_PANELS: ReadonlySet<number> = new Set([0, 1])
const FIRST_MOVES = ["pointermove", "pointerdown", "wheel", "keydown"] as const

type NearPanels = {
  near: ReadonlySet<number>
  approach: (index: number) => void
}

export function useNearPanels(): NearPanels {
  const [near, setNear] = useState(FIRST_PANELS)

  useEffect(() => {
    const listeners = new AbortController()
    const handleFirstMove = () => {
      listeners.abort()
      preloadPanels()
    }
    for (const type of FIRST_MOVES) {
      window.addEventListener(type, handleFirstMove, {
        passive: true,
        signal: listeners.signal,
      })
    }
    return () => listeners.abort()
  }, [])

  return {
    near,
    approach: (index) =>
      startTransition(() =>
        setNear((prev) => new Set([...prev, index - 1, index, index + 1]))
      ),
  }
}
