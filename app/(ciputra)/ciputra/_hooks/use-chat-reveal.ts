"use client"

import gsap from "gsap"
import { useLayoutEffect, useRef } from "react"

const ENTER_SECONDS = 0.5
const ROW_GAP_SECONDS = 0.45
const MARK_SHIFT_PX = 14

function bornAt(root: HTMLElement, attribute: string, frame: number) {
  return Array.from(
    root.querySelectorAll<HTMLElement>(`[${attribute}="${frame}"]`)
  )
}

function revealFrame(root: HTMLElement, frame: number) {
  const timeline = gsap.timeline()
  const shown = bornAt(root, "data-born", frame)
  if (shown.length > 0)
    timeline.from(shown, {
      autoAlpha: 0,
      y: 12,
      duration: ENTER_SECONDS,
      ease: "expo.out",
      stagger: 0.15,
    })

  bornAt(root, "data-mark-born", frame).forEach((row, position) => {
    const at = position * ROW_GAP_SECONDS
    const side = row.dataset.markSide === "end" ? 1 : -1
    const fill = row.querySelector("[data-mark-fill]")
    const tie = row.querySelector("[data-mark-tie]")
    const label = row.querySelector("[data-mark-label]")
    if (fill)
      timeline.from(
        fill,
        { scaleX: 0, duration: ENTER_SECONDS, ease: "expo.out" },
        at
      )
    if (tie)
      timeline.from(
        tie,
        { scaleX: 0, duration: ENTER_SECONDS * 0.6, ease: "expo.out" },
        at + 0.1
      )
    if (label)
      timeline.from(
        label,
        {
          autoAlpha: 0,
          x: side * MARK_SHIFT_PX,
          duration: ENTER_SECONDS,
          ease: "expo.out",
        },
        at + 0.15
      )
  })
  return timeline
}

export function useChatReveal(frame: number) {
  const rootRef = useRef<HTMLDivElement>(null)
  const lastFrame = useRef(frame)

  useLayoutEffect(() => {
    const root = rootRef.current
    const isForward = frame > lastFrame.current
    lastFrame.current = frame
    if (!root || !isForward) return

    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      revealFrame(root, frame)
    })
    return () => mm.revert()
  }, [frame])

  return rootRef
}
