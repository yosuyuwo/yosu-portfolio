"use client"

// mounts a panel once the visitor is one step away from it, so the page starts with only the first two.

import { startTransition, useEffect, useRef, useState } from "react"

import { preloadPanels } from "../../../_lib/lazy-panels"
import { whenCalm } from "../../../_lib/when-calm"

const FIRST_PANELS: ReadonlySet<number> = new Set([0, 1])
const FIRST_MOVES = ["pointermove", "pointerdown", "wheel", "keydown"] as const

type NearPanels = {
  near: ReadonlySet<number>
  // mounts the panel about to be shown
  approach: (index: number) => void
  // the panel landed on: its neighbours compile their shaders once the page is still, not while it moves
  settle: (index: number) => void
}

function withPanels(
  prev: ReadonlySet<number>,
  indexes: readonly number[]
): ReadonlySet<number> {
  if (indexes.every((index) => prev.has(index))) return prev
  return new Set([...prev, ...indexes])
}

export function useNearPanels(): NearPanels {
  const [near, setNear] = useState(FIRST_PANELS)
  const cancelNeighboursRef = useRef<() => void>(() => {})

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
    return () => {
      listeners.abort()
      cancelNeighboursRef.current()
    }
  }, [])

  function approach(index: number) {
    cancelNeighboursRef.current()
    startTransition(() => setNear((prev) => withPanels(prev, [index])))
  }

  function settle(index: number) {
    approach(index)
    cancelNeighboursRef.current = whenCalm(() =>
      startTransition(() =>
        setNear((prev) => withPanels(prev, [index - 1, index + 1]))
      )
    )
  }

  return { near, approach, settle }
}
