"use client"

import gsap from "gsap"
import { useLayoutEffect, useRef } from "react"

import { scrollInstant } from "@/app/_lib/smooth-scroll"

const SHIFT_PX = 40
const ENTER_SECONDS = 0.6

export function useSlideTransition(index: number) {
  const slideRef = useRef<HTMLDivElement>(null)
  const lastIndex = useRef(index)

  useLayoutEffect(() => {
    const slide = slideRef.current
    const direction = Math.sign(index - lastIndex.current)
    lastIndex.current = index
    if (!slide || direction === 0) return

    scrollInstant(0)
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        slide,
        { autoAlpha: 0, x: direction * SHIFT_PX },
        {
          autoAlpha: 1,
          x: 0,
          duration: ENTER_SECONDS,
          ease: "expo.out",
          clearProps: "transform,opacity,visibility",
        }
      )
    })
    return () => mm.revert()
  }, [index])

  return slideRef
}
