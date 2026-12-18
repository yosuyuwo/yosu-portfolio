"use client"

// the page hero's colour wipes in on its own first; the hero's content waits for it before playing its entrance.

import {
  createContext,
  useContext,
  useLayoutEffect,
  useState,
  type RefObject,
} from "react"
import gsap from "gsap"

import { isIntroPending } from "@/app/_lib/intro-visit"

import { isHeroHandoff } from "../../../_lib/hero-handoff"

const HIDDEN = "inset(0% 0% 100% 0%)"
const SHOWN = "inset(0% 0% 0% 0%)"
const WIPE = { duration: 0.9, ease: "expo.out" } as const

export const BackdropInContext = createContext(true)

export function useBackdropIn(): boolean {
  return useContext(BackdropInContext)
}

function isClientNavigation(): boolean {
  return document.documentElement.hasAttribute("data-booted")
}

// a first load without the intro overlay is already on screen, and a "next project" handoff arrives settled
function shouldWipe(): boolean {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false
  }
  if (isHeroHandoff()) return false
  return isClientNavigation() || isIntroPending()
}

function heroIn(header: HTMLElement | null): HTMLElement | null {
  return header?.querySelector<HTMLElement>("[data-hero-block]") ?? null
}

// call from the page header that holds the hero; "next project" teasers keep the context default
export function useBackdropEnter(
  headerRef: RefObject<HTMLElement | null>,
  isOverlayDone: boolean
): boolean {
  const [isIn, setIsIn] = useState(false)
  const [isWiping, setIsWiping] = useState(false)

  useLayoutEffect(() => {
    const hero = heroIn(headerRef.current)
    const willWipe = hero !== null && shouldWipe()
    if (willWipe) gsap.set(hero, { clipPath: HIDDEN })
    setIsWiping(willWipe)
    if (!willWipe) setIsIn(true)
  }, [headerRef])

  useLayoutEffect(() => {
    const hero = heroIn(headerRef.current)
    if (!isWiping || !isOverlayDone || !hero) return
    const tween = gsap.fromTo(
      hero,
      { clipPath: HIDDEN },
      {
        clipPath: SHOWN,
        ...WIPE,
        clearProps: "clipPath",
        onComplete: () => setIsIn(true),
      }
    )
    return () => {
      tween.kill()
    }
  }, [headerRef, isWiping, isOverlayDone])

  return isIn
}
