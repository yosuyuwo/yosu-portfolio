"use client"

import gsap from "gsap"
import { useLayoutEffect, useRef } from "react"

export const FILL_SECONDS = 1
export const FILL_DELAY = 0.25
export const FILL_STAGGER = 0.12

export function useBarFill<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useLayoutEffect(() => {
    const root = ref.current
    if (!root) return
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(root.querySelectorAll("[data-bar-fill]"), {
        scaleX: 0,
        transformOrigin: "left center",
        duration: FILL_SECONDS,
        delay: FILL_DELAY,
        stagger: FILL_STAGGER,
        ease: "expo.out",
      })
    })
    return () => mm.revert()
  }, [])

  return ref
}
