"use client"

// when a hero plays its entrance: a page hero on arrival (after the first-visit overlay lifts), a "next project" teaser once part of it scrolls into view.

import { useEffect, useRef, useState, useSyncExternalStore } from "react"
import type { RefObject } from "react"

import { INTRO_DONE_EVENT, isIntroPending } from "@/app/_lib/intro-visit"

import { isHeroHandoff } from "../../../_lib/hero-handoff"
import { useBackdropIn } from "./use-backdrop-enter"

const TEASER_VISIBLE_RATIO = 0.15

function subscribeToOverlay(onChange: () => void): () => void {
  window.addEventListener(INTRO_DONE_EVENT, onChange)
  return () => window.removeEventListener(INTRO_DONE_EVENT, onChange)
}

const isOverlayLifted = () => !isIntroPending()
const isOverlayPendingOnServer = () => false

export type HeroEnter<T extends HTMLElement> = {
  ref: RefObject<T | null>
  // false when a "next project" click lands here: the hero arrives already settled
  hasIntro: boolean
  isEntering: boolean
}

export function useOverlayDone(): boolean {
  return useSyncExternalStore(
    subscribeToOverlay,
    isOverlayLifted,
    isOverlayPendingOnServer
  )
}

// pass a ref the hero already holds, or attach the returned one to any element inside the hero
export function useHeroEnter<T extends HTMLElement>(
  isPage: boolean,
  existingRef?: RefObject<T | null>
): HeroEnter<T> {
  const ownRef = useRef<T>(null)
  const ref = existingRef ?? ownRef
  const [hasIntro] = useState(() => !isPage || !isHeroHandoff())
  const [isTeaserVisible, setIsTeaserVisible] = useState(false)
  const isOverlayDone = useOverlayDone()
  const isBackdropIn = useBackdropIn()

  useEffect(() => {
    const target = ref.current?.closest("[data-hero-block]") ?? ref.current
    if (isPage || !target) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setIsTeaserVisible(true)
        observer.disconnect()
      },
      { threshold: TEASER_VISIBLE_RATIO }
    )
    observer.observe(target)
    return () => observer.disconnect()
  }, [isPage, ref])

  return {
    ref,
    hasIntro,
    isEntering: isOverlayDone && (isPage ? isBackdropIn : isTeaserVisible),
  }
}
