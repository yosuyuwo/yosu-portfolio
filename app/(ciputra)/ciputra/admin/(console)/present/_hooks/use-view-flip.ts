"use client"

import gsap from "gsap"
import { Flip } from "gsap/Flip"
import { useCallback, useEffect, useLayoutEffect, useRef } from "react"

const FLIP_SECONDS = 0.9
const ENTER_RISE_PX = 28
const ENTER_STAGGER_SECONDS = 0.06
const FLIP_TARGETS = "[data-flip-id]"
const LEAVE_TARGETS = "[data-flip-leave]"
const LEAVE_SECONDS = 0.35
const LEAVE_STAGGER_SECONDS = 0.04

export function useViewFlip(view: string) {
  const scopeRef = useRef<HTMLDivElement>(null)
  const lastLayout = useRef<Flip.FlipState | null>(null)
  const lastView = useRef(view)
  const motion = useRef<gsap.MatchMedia | null>(null)

  useLayoutEffect(() => {
    const scope = scopeRef.current
    if (!scope) return
    gsap.registerPlugin(Flip)

    const previous = lastLayout.current
    const hasChanged = lastView.current !== view
    lastView.current = view
    const remember = () => {
      lastLayout.current = Flip.getState(scope.querySelectorAll(FLIP_TARGETS))
    }
    remember()
    if (!hasChanged || !previous) return

    motion.current?.revert()
    motion.current = gsap.matchMedia()
    motion.current.add("(prefers-reduced-motion: no-preference)", () => {
      Flip.from(previous, {
        targets: scope.querySelectorAll(FLIP_TARGETS),
        duration: FLIP_SECONDS,
        ease: "expo.inOut",
        scale: true,
        onComplete: remember,
        onEnter: (elements) =>
          gsap.fromTo(
            elements,
            { autoAlpha: 0, y: ENTER_RISE_PX },
            {
              autoAlpha: 1,
              y: 0,
              duration: FLIP_SECONDS * 0.8,
              delay: FLIP_SECONDS * 0.45,
              ease: "expo.out",
              stagger: ENTER_STAGGER_SECONDS,
            }
          ),
      })
    })
  })

  useEffect(() => {
    const scope = scopeRef.current
    if (!scope) return
    // Entering fullscreen on the projector moves everything; keep the "from" layout current.
    const handleResize = () => {
      lastLayout.current = Flip.getState(scope.querySelectorAll(FLIP_TARGETS))
    }
    window.addEventListener("resize", handleResize)
    return () => {
      window.removeEventListener("resize", handleResize)
      motion.current?.revert()
    }
  }, [])

  const leave = useCallback((onDone: () => void) => {
    const scope = scopeRef.current
    const leaving = scope?.querySelectorAll(LEAVE_TARGETS)
    const isReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    if (!leaving?.length || isReduced) {
      onDone()
      return
    }
    gsap.to(leaving, {
      autoAlpha: 0,
      y: ENTER_RISE_PX,
      scale: 0.96,
      duration: LEAVE_SECONDS,
      ease: "power2.in",
      stagger: { each: LEAVE_STAGGER_SECONDS, from: "end" },
      onComplete: onDone,
    })
  }, [])

  return { scopeRef, leave }
}
