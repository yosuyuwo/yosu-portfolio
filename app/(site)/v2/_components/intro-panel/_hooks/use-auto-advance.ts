"use client"

import { useEffect, useRef, useState } from "react"
import type { RefObject } from "react"
import gsap from "gsap"

import { useOverlayDone } from "../../../../(chrome)/work/[slug]/_components/case-study-hero/_hooks/use-hero-enter"

const STEP_S = 3

type AutoAdvance = {
  rootRef: RefObject<HTMLDivElement | null>
  barRef: RefObject<HTMLSpanElement | null>
  setIsHeld: (isHeld: boolean) => void
  restart: () => void
}

// fills the bar over three seconds, then steps; held keeps the elapsed time
export function useAutoAdvance(
  step: number,
  onAdvance: () => void
): AutoAdvance {
  const rootRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLSpanElement>(null)
  const tweenRef = useRef<gsap.core.Tween | null>(null)
  const advanceRef = useRef(onAdvance)
  const [isHeld, setIsHeld] = useState(false)
  const [isInView, setIsInView] = useState(false)
  const isPaused = !useOverlayDone() || isHeld || !isInView

  useEffect(() => {
    advanceRef.current = onAdvance
  })

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const observer = new IntersectionObserver(([entry]) =>
      setIsInView(entry.isIntersecting)
    )
    observer.observe(root)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const bar = barRef.current
    if (!bar) return
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      tweenRef.current = gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: STEP_S,
          ease: "none",
          paused: true,
          onComplete: () => advanceRef.current(),
        }
      )
      return () => {
        tweenRef.current = null
      }
    })
    return () => mm.revert()
  }, [step])

  useEffect(() => {
    tweenRef.current?.paused(isPaused)
  }, [step, isPaused])

  return {
    rootRef,
    barRef,
    setIsHeld,
    restart: () => void tweenRef.current?.progress(0),
  }
}
