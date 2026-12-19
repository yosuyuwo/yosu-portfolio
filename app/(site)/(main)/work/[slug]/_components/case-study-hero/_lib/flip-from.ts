import gsap from "gsap"
import { Flip } from "gsap/Flip"

import { prefersReducedMotion } from "@/app/_lib/webgl"

export const EXPAND_S = 0.7

gsap.registerPlugin(Flip)

export function recordFlip(el: HTMLElement): Flip.FlipState {
  return Flip.getState(el)
}

function flipVars(onComplete?: () => void): Flip.FromToVars {
  return {
    scale: true,
    duration: prefersReducedMotion() ? 0 : EXPAND_S,
    ease: "expo.inOut",
    onComplete,
  }
}

export function flipFrom(el: HTMLElement, first: Flip.FlipState): void {
  // an unfinished flip has to land first, or its leftover transform would count as the new layout
  Flip.killFlipsOf(el, true)
  Flip.from(first, { ...flipVars(), targets: el })
}

export function flipInto(
  el: HTMLElement,
  target: HTMLElement,
  onComplete: () => void
): void {
  Flip.killFlipsOf(el)
  // a zero-length fit never reports that it finished
  if (prefersReducedMotion()) {
    onComplete()
    return
  }
  Flip.fit(el, target, flipVars(onComplete))
}
