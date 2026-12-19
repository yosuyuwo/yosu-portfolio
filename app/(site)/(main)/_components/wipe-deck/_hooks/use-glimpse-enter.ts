"use client"

// once the first-visit overlay lifts, the first work's hero rises from the bottom of the screen up to the intro's edge.

import { useLayoutEffect, useRef } from "react"
import type { RefObject } from "react"
import gsap from "gsap"

import { isIntroPending } from "@/app/_lib/intro-visit"

import { whenCalm } from "../../../_lib/when-calm"

const RISE = { duration: 1.3, ease: "expo.out" } as const

export function useGlimpseEnter(
  stageRef: RefObject<HTMLElement | null>,
  isReady: boolean,
  isOnIntro: boolean
): void {
  const tweenRef = useRef<gsap.core.Tween | null>(null)
  const isUnderOverlayRef = useRef(false)

  useLayoutEffect(() => {
    isUnderOverlayRef.current = isIntroPending()
    const stage = stageRef.current
    const [intro, firstWork] =
      stage?.querySelectorAll<HTMLElement>("[data-panel]") ?? []
    // the deck clips the panel's face itself, so this clips the hero inside it
    const hero = firstWork?.querySelector("[data-hero-block]")
    if (!stage || !hero) return
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const shownPx = stage.clientHeight - intro.clientHeight
      tweenRef.current = gsap.fromTo(
        hero,
        { clipPath: `inset(${shownPx}px 0px 0px 0px)` },
        {
          clipPath: "inset(0px 0px 0px 0px)",
          ...RISE,
          paused: true,
          immediateRender: true,
          clearProps: "clipPath",
        }
      )
      return () => {
        tweenRef.current = null
      }
    })
    return () => mm.revert()
  }, [stageRef])

  useLayoutEffect(() => {
    if (!isOnIntro) {
      tweenRef.current?.progress(1)
      return
    }
    if (!isReady) return
    if (isUnderOverlayRef.current) {
      tweenRef.current?.play()
      return
    }
    return whenCalm(() => tweenRef.current?.play())
  }, [isReady, isOnIntro])
}
