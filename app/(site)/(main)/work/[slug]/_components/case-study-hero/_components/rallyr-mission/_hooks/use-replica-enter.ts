import { useLayoutEffect } from "react"
import type { RefObject } from "react"
import gsap from "gsap"

const RISE_PX = 48
const CARD_RISE_PX = 24

// the window rises into place, then its mission cards follow in reading order
export function useReplicaEnter(
  rootRef: RefObject<HTMLDivElement | null>,
  hasIntro: boolean,
  isEntering: boolean
) {
  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || !hasIntro) return
    const frame = root.querySelectorAll("[data-replica-frame]")
    const cards = root.querySelectorAll("[data-replica-card]")
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (!isEntering) {
        gsap.set(frame, { y: RISE_PX, autoAlpha: 0 })
        gsap.set(cards, { y: CARD_RISE_PX, autoAlpha: 0 })
        return
      }
      gsap
        .timeline({ delay: 0.2, defaults: { ease: "expo.out" } })
        .fromTo(
          frame,
          { y: RISE_PX, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 1.1 }
        )
        .fromTo(
          cards,
          { y: CARD_RISE_PX, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.07 },
          0.35
        )
    })
    return () => mm.revert()
  }, [rootRef, hasIntro, isEntering])
}
