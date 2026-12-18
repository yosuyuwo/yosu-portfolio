// a "next project" click stamps this so the arriving hero skips its intro; it expires so a later visit still plays it
const HANDOFF_WINDOW_MS = 3000
let handoffAt = -Infinity

export function beginHeroHandoff(): void {
  handoffAt = performance.now()
}

export function isHeroHandoff(): boolean {
  return performance.now() - handoffAt < HANDOFF_WINDOW_MS
}
