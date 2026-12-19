"use client"

import { useTuck } from "../../work-island/_hooks/use-tuck"
import type { DeckStep } from "./use-back-hint"

const STEPS_TO_TUCK = 2

// a jump, or landing on either end, always shows the island
export function useDeckDock(lastIndex: number): {
  isMinimized: boolean
  restore: () => void
  trackStep: (step: DeckStep) => void
} {
  const { isMinimized, restore, travel } = useTuck()

  function trackStep({ direction, target, isJump }: DeckStep) {
    if (isJump || target === 0 || target === lastIndex) restore()
    else travel(direction, STEPS_TO_TUCK)
  }

  return { isMinimized, restore, trackStep }
}
