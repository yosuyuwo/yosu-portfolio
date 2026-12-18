"use client"

import gsap from "gsap"
import { useEffect, useRef } from "react"

import { STACK_X, Y_OFFSET, Y_PATH } from "@/app/_components/logo-mark"
import { markIntroDone, shouldSkipIntro } from "@/app/_lib/intro-visit"
import {
  bootWithoutIntro,
  markBooted,
  revealPage,
} from "@/app/_lib/reveal-page"
import { prefersReducedMotion } from "@/app/_lib/webgl"
import { SITE_FAMILY_NAME, SITE_GIVEN_NAME } from "@/lib/site-content"

import { loadShots } from "./_lib/shots"

const WIPE_FROM = "inset(100% 0% 0% 0%)"
const WIPE_SHOWN = "inset(0% 0% 0% 0%)"
const WIPE_GONE = "inset(0% 0% 100% 0%)"
const CUTS_S = 3.8
const LOOPS = 2
// each shot holds this fraction of the one before, so the cuts speed up exponentially
const CUT_RATIO = 0.82
const LOGO_HOLD_S = 1.4
const NAME_AT = CUTS_S + LOGO_HOLD_S
const NAME_HOLD_S = 0.8
const TOP_BAR_DELAY = 0.15

function wipeInLogo(q: gsap.utils.SelectorFunc): gsap.core.Timeline {
  return gsap
    .timeline({ delay: 0.1 })
    .set(q("[data-intro-y]"), { x: STACK_X })
    .fromTo(
      q("[data-intro-logo]"),
      { visibility: "visible", clipPath: WIPE_FROM },
      { clipPath: WIPE_SHOWN, duration: 0.7, ease: "expo.out" }
    )
    .set(q("[data-intro-logo]"), { clearProps: "clipPath" })
}

function cutTime(index: number, count: number): number {
  return (
    (CUTS_S * (1 - Math.pow(CUT_RATIO, index))) /
    (1 - Math.pow(CUT_RATIO, count))
  )
}

function cutThrough(
  q: gsap.utils.SelectorFunc,
  shots: HTMLImageElement[]
): gsap.core.Timeline {
  const split = { duration: CUTS_S, ease: "sine.inOut" }
  const tl = gsap.timeline()
  const cuts = Array.from({ length: LOOPS }, () => shots).flat()
  cuts.forEach((shot, i) => {
    const at = cutTime(i, cuts.length)
    if (i > 0) tl.set(cuts[i - 1], { visibility: "hidden" }, at)
    tl.set(shot, { visibility: "visible" }, at)
  })
  return tl
    .fromTo(
      q("[data-intro-shots]"),
      { scale: 1.08 },
      { scale: 1, duration: CUTS_S, ease: "none" },
      0
    )
    .to(q("[data-intro-y='left']"), { x: 0, ...split }, 0)
    .to(q("[data-intro-y='right']"), { x: Y_OFFSET, ...split }, 0)
}

function slideInTopBar(): gsap.core.Tween {
  const topBar = document.querySelector<HTMLElement>("[data-topbar]")
  // inline styles from the tween keep it hidden until it plays, so the CSS hide can lift now
  topBar?.setAttribute("data-entered", "")
  return gsap.fromTo(
    topBar,
    { autoAlpha: 0, yPercent: -100 },
    {
      autoAlpha: 1,
      yPercent: 0,
      duration: 0.9,
      ease: "expo.out",
      clearProps: "transform,opacity,visibility",
    }
  )
}

function playShots(
  root: HTMLElement,
  shots: HTMLImageElement[]
): gsap.core.Timeline {
  const q = gsap.utils.selector(root)
  return (
    gsap
      .timeline()
      .add(cutThrough(q, shots))
      // set here, not in a nested timeline: gsap can skip one that has no duration
      .set(q("[data-intro-shots]"), { display: "none" }, CUTS_S)
      .set(q("[data-intro-logo]"), { mixBlendMode: "normal" }, CUTS_S)
      .set(q("[data-intro-y='left']"), { color: "var(--foreground)" }, CUTS_S)
      .set(q("[data-intro-y='right']"), { color: "var(--brand)" }, CUTS_S)
      .set(q("[data-intro-name]"), { visibility: "visible" }, NAME_AT)
      .fromTo(
        root,
        { clipPath: WIPE_SHOWN },
        { clipPath: WIPE_GONE, duration: 0.9, ease: "expo.inOut" },
        NAME_AT + NAME_HOLD_S
      )
      .add(revealPage(), "-=0.5")
      .call(markIntroDone, undefined, "<")
      .add(slideInTopBar(), `<${TOP_BAR_DELAY}`)
  )
}

export function IntroOverlay() {
  const rootRef = useRef<HTMLDivElement>(null)
  const shotsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    const stage = shotsRef.current
    if (!root || !stage) return
    if (prefersReducedMotion()) return markIntroDone()
    if (shouldSkipIntro()) {
      bootWithoutIntro()
      return markIntroDone()
    }

    const html = document.documentElement
    // unscoped: revealPage looks its targets up across the whole page
    const motion = gsap.context(() => {})
    let isCancelled = false
    html.style.overflow = "hidden"

    const run = async () => {
      const wipe = new Promise<void>((resolve) =>
        motion.add(() => {
          wipeInLogo(gsap.utils.selector(root)).call(() => resolve())
        })
      )
      const [shots] = await Promise.all([loadShots(), wipe])
      if (isCancelled) return
      stage.replaceChildren(...shots)
      motion.add(() => {
        playShots(root, shots).eventCallback("onComplete", () => {
          html.style.overflow = ""
          gsap.set(root, { display: "none" })
        })
      })
      markBooted()
    }
    void run()

    return () => {
      isCancelled = true
      html.style.overflow = ""
      motion.revert()
      stage.replaceChildren()
    }
  }, [])

  return (
    <div
      ref={rootRef}
      data-intro
      aria-hidden
      className="fixed inset-0 z-50 grid place-items-center overflow-hidden bg-background"
    >
      <div ref={shotsRef} data-intro-shots className="absolute inset-0" />
      <svg
        data-intro-logo
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 54 45"
        className="invisible relative h-20 w-auto overflow-visible text-white mix-blend-difference md:h-28"
      >
        <path data-intro-y="left" d={Y_PATH} fill="currentColor" />
        <path data-intro-y="right" d={Y_PATH} fill="currentColor" />
      </svg>
      <div
        data-intro-name
        className="invisible absolute inset-0 grid place-items-center bg-brand text-white dark:bg-(--brand-inverse)"
      >
        <p className="text-[clamp(2.75rem,5vw,4.5rem)] leading-[0.98] font-semibold tracking-[-0.045em]">
          {SITE_GIVEN_NAME}
          <br />
          {SITE_FAMILY_NAME}
        </p>
      </div>
    </div>
  )
}
