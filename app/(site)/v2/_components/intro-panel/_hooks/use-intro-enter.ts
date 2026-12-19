"use client"

// the intro's entrance: the two lines draw out from the centre, and everything around them follows.

import { useLayoutEffect, useRef } from "react"
import type { RefObject } from "react"
import gsap from "gsap"

import { isIntroPending } from "@/app/_lib/intro-visit"
import { prefersReducedMotion } from "@/app/_lib/webgl"

import { useOverlayDone } from "../../../../(chrome)/work/[slug]/_components/case-study-hero/_hooks/use-hero-enter"
import { whenCalm } from "../../../_lib/when-calm"

const EASE = "expo.out"
const LINE_STAGGER_S = 0.09
// the overlay is still wiping off when it hands over, and would hide the lines' start
const OVERLAY_CLEAR_S = 0.45
const WORD_HIDDEN = "inset(0% -10% 100% -10%)"
const WORD_SHOWN = "inset(-10% -10% -25% -10%)"

type Parts = Record<
  "line" | "word" | "tab" | "skill" | "link" | "action",
  HTMLElement[]
>

function findParts(panel: HTMLElement): Parts {
  const all = (selector: string) =>
    gsap.utils.toArray<HTMLElement>(selector, panel)
  const openGroup = panel.querySelector("[role=tabpanel]")
  return {
    line: all("[data-in=line]"),
    word: all("[data-in=word]"),
    tab: all("[role=tab]"),
    skill: gsap.utils.toArray<HTMLElement>("[role=listitem]", openGroup),
    link: all("[data-in=link]"),
    action: all("[data-in=action]"),
  }
}

function hide({ line, word, tab, skill, link, action }: Parts): void {
  gsap.set(line, { scaleX: 0 })
  gsap.set(word, {
    display: "inline-block",
    yPercent: 100,
    clipPath: WORD_HIDDEN,
  })
  gsap.set([...tab, ...skill], { y: 14, opacity: 0 })
  // both ends of the row start nearer the centre and move outwards with the lines
  gsap.set(link, { x: 24, opacity: 0 })
  gsap.set(action, { x: -24, opacity: 0 })
}

function lineDelays(words: HTMLElement[]): number[] {
  const tops = words.map((word) => word.offsetTop)
  const lines = [...new Set(tops)].sort((a, b) => a - b)
  return tops.map((top) => lines.indexOf(top) * LINE_STAGGER_S)
}

function show(
  { line, word, tab, skill, link, action }: Parts,
  delay: number
): void {
  const delays = lineDelays(word)
  const settled = { y: 0, opacity: 1, ease: EASE, clearProps: "transform" }
  const outwards = { x: 0, opacity: 1, ease: EASE, clearProps: "transform" }
  gsap
    .timeline({ delay })
    .to(line, {
      scaleX: 1,
      duration: 1.3,
      ease: "power3.out",
      stagger: 0.08,
      clearProps: "transform",
    })
    .to(
      word,
      {
        yPercent: 0,
        clipPath: WORD_SHOWN,
        duration: 1.1,
        ease: EASE,
        stagger: (i: number) => delays[i],
        clearProps: "transform,clipPath,display",
      },
      0.3
    )
    .to(tab, { ...settled, duration: 0.9, stagger: 0.04 }, 0.45)
    .to(skill, { ...settled, duration: 0.9, stagger: 0.03 }, 0.6)
    .to(
      link,
      { ...outwards, duration: 1, stagger: { each: 0.06, from: "end" } },
      0.7
    )
    .to(action, { ...outwards, duration: 1, stagger: 0.08 }, 0.7)
}

// a reload within the visit has already painted the content, so hiding it again would flash
function shouldEnter(): boolean {
  const isClientNavigation =
    document.documentElement.hasAttribute("data-booted")
  return !prefersReducedMotion() && (isIntroPending() || isClientNavigation)
}

/** Attach the ref to any element inside the intro's panel. */
export function useIntroEnter(): RefObject<HTMLDivElement | null> {
  const ref = useRef<HTMLDivElement>(null)
  const showRef = useRef<(() => void) | null>(null)
  const isReady = useOverlayDone()
  const isUnderOverlayRef = useRef(false)

  useLayoutEffect(() => {
    const panel = ref.current?.closest<HTMLElement>("[data-panel]")
    if (!panel || !shouldEnter()) return
    isUnderOverlayRef.current = isIntroPending()
    const parts = findParts(panel)
    const motion = gsap.context(() => hide(parts))
    const delay = isUnderOverlayRef.current ? OVERLAY_CLEAR_S : 0
    showRef.current = () => motion.add(() => show(parts, delay))
    return () => {
      showRef.current = null
      motion.revert()
    }
  }, [])

  useLayoutEffect(() => {
    if (!isReady) return
    const play = () => showRef.current?.()
    // the overlay gave the page time to settle, and waiting on would show it empty
    if (isUnderOverlayRef.current) return play()
    return whenCalm(play)
  }, [isReady])

  return ref
}
