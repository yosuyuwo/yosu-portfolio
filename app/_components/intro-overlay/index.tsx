"use client"

import gsap from "gsap"
import { useEffect, useRef, useState } from "react"

import { STACK_X, Y_OFFSET, Y_PATH } from "@/app/_components/logo-mark"
import { markIntroDone, shouldSkipIntro } from "@/app/_lib/intro-visit"
import {
  bootWithoutIntro,
  markBooted,
  revealPage,
} from "@/app/_lib/reveal-page"
import { prefersReducedMotion } from "@/app/_lib/webgl"

import { LoadCount } from "./_components/load-count"
import { NameCover } from "./_components/name-cover"
import { isSmallScreen } from "./_lib/is-light-intro"
import { createMarkFill, FILL_EMPTY } from "./_lib/mark-fill"
import { loadShots } from "./_lib/shots"

const STACKED = `translate(${STACK_X} 0)`
const WIPE_FROM = "inset(100% 0% 0% 0%)"
const WIPE_SHOWN = "inset(0% 0% 0% 0%)"
const WIPE_GONE = "inset(0% 0% 100% 0%)"
const CUTS_S = 3.8
const LOGO_HOLD_S = 1.4
// with no shots to cut through, the split has nothing to wait for
const PLAIN_SPLIT_S = 1.2
const PLAIN_HOLD_S = 0.5
// each shot holds this fraction of the one before, so the cuts speed up exponentially
const CUT_RATIO = 0.82
const NAME_HOLD_S = 0.8
const CLOSING_LOGO_S = 0.7
const TOP_BAR_DELAY = 0.15
const EMPTY_S = 0.25
const COUNT_STEPS = 10
// lets the last digits finish rolling to 100
const COUNT_HOLD_S = 0.65

// the empty page first, then the faint logo wipes up and the count joins it
function wipeInLoader(q: gsap.utils.SelectorFunc): gsap.core.Timeline {
  return gsap
    .timeline({ delay: EMPTY_S })
    .fromTo(
      q("[data-intro-logo]"),
      { visibility: "visible", clipPath: WIPE_FROM },
      { clipPath: WIPE_SHOWN, duration: 0.7, ease: "expo.out" }
    )
    .set(q("[data-intro-logo]"), { clearProps: "clipPath" })
    .fromTo(
      q("[data-intro-count]"),
      { autoAlpha: 0 },
      { autoAlpha: 1, duration: 0.3, ease: "power2.out" },
      "-=0.3"
    )
}

function clearLoader(q: gsap.utils.SelectorFunc): gsap.core.Timeline {
  return gsap
    .timeline({ delay: COUNT_HOLD_S })
    .set(q("[data-intro-track]"), { display: "none" })
    .set(q("[data-intro-fill]"), { clearProps: "clipPath" })
    .to(q("[data-intro-count]"), {
      autoAlpha: 0,
      duration: 0.4,
      ease: "power2.out",
    })
}

function cutTime(index: number, count: number): number {
  return (
    (CUTS_S * (1 - Math.pow(CUT_RATIO, index))) /
    (1 - Math.pow(CUT_RATIO, count))
  )
}

function cutThrough(
  q: gsap.utils.SelectorFunc,
  shots: HTMLImageElement[],
  duration: number
): gsap.core.Timeline {
  const split = { duration, ease: "sine.inOut" }
  const tl = gsap.timeline()
  shots.forEach((shot, i) => {
    const at = cutTime(i, shots.length)
    if (i > 0) tl.set(shots[i - 1], { visibility: "hidden" }, at)
    tl.set(shot, { visibility: "visible" }, at)
  })
  return tl
    .fromTo(
      q("[data-intro-shots]"),
      { scale: 1.08 },
      { scale: 1, duration, ease: "none" },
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

function enterPage(): gsap.core.Timeline {
  return gsap
    .timeline()
    .call(markIntroDone, undefined, 0)
    .add(revealPage(), 0)
    .add(slideInTopBar(), TOP_BAR_DELAY)
}

function paintLogo(q: gsap.utils.SelectorFunc): void {
  gsap.set(q("[data-intro-logo]"), { mixBlendMode: "normal" })
  gsap.set(q("[data-intro-y='left']"), { color: "var(--foreground)" })
  gsap.set(q("[data-intro-y='right']"), { color: "var(--brand)" })
}

function showSplitLogo(q: gsap.utils.SelectorFunc): void {
  gsap.set(q("[data-intro-name], [data-intro-count]"), { display: "none" })
  gsap.set(q("[data-intro-track]"), { display: "none" })
  gsap.set(q("[data-intro-fill]"), { clearProps: "clipPath" })
  gsap.set(q("[data-intro-y='left']"), { x: 0 })
  gsap.set(q("[data-intro-y='right']"), { x: Y_OFFSET })
  gsap.set(q("[data-intro-logo]"), { visibility: "visible" })
  paintLogo(q)
}

// small screens: the filled name cuts to the logo, which fades up off the page
function closeOnLogo(root: HTMLElement): gsap.core.Timeline {
  const q = gsap.utils.selector(root)
  const leave = { duration: 0.6, ease: "power2.inOut" }
  return gsap
    .timeline({ delay: COUNT_HOLD_S })
    .call(showSplitLogo, [q], 0)
    .to(q("[data-intro-logo]"), { y: -40, ...leave }, CLOSING_LOGO_S)
    .to(root, { autoAlpha: 0, ...leave }, "<")
    .add(enterPage(), "<0.2")
}

function playShots(
  root: HTMLElement,
  shots: HTMLImageElement[]
): gsap.core.Timeline {
  const q = gsap.utils.selector(root)
  const hasShots = shots.length > 0
  const splitS = hasShots ? CUTS_S : PLAIN_SPLIT_S
  const nameAt = splitS + (hasShots ? LOGO_HOLD_S : PLAIN_HOLD_S)
  return (
    gsap
      .timeline()
      .add(cutThrough(q, shots, splitS))
      // set here, not in a nested timeline: gsap can skip one that has no duration
      .set(q("[data-intro-shots]"), { display: "none" }, splitS)
      .call(paintLogo, [q], splitS)
      .set(q("[data-intro-name]"), { visibility: "visible" }, nameAt)
      .fromTo(
        root,
        { clipPath: WIPE_SHOWN },
        { clipPath: WIPE_GONE, duration: 0.9, ease: "expo.inOut" },
        nameAt + NAME_HOLD_S
      )
      .add(enterPage(), "-=0.5")
  )
}

// in steps, so the digits have time to roll between changes
function toPercent(share: number): number {
  return Math.round(
    (Math.floor(share * COUNT_STEPS + 1e-6) / COUNT_STEPS) * 100
  )
}

export function IntroOverlay() {
  const [percent, setPercent] = useState(0)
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

    const play = (build: () => gsap.core.Timeline) =>
      new Promise<void>((resolve) =>
        motion.add(() => {
          build().call(() => resolve())
        })
      )

    const run = async () => {
      const q = gsap.utils.selector(root)
      const isSmall = isSmallScreen()
      const mark = q(isSmall ? "[data-intro-name-fill]" : "[data-intro-fill]")
      const fill = createMarkFill(mark[0], (share) =>
        setPercent(toPercent(share))
      )
      const entered = isSmall ? undefined : play(() => wipeInLoader(q))
      const [shots] = await Promise.all([
        // the images load during the wipe, but the fill waits for it
        loadShots(async (share) => {
          await entered
          if (!isCancelled) motion.add(() => fill.to(share))
        }),
        fill.done,
      ])
      if (isCancelled) return
      if (!isSmall) await play(() => clearLoader(q))
      if (isCancelled) return
      stage.replaceChildren(...shots)
      const ending = play(() =>
        isSmall ? closeOnLogo(root) : playShots(root, shots)
      )
      markBooted()
      await ending
      if (isCancelled) return
      html.style.overflow = ""
      root.style.display = "none"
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
        <path
          data-intro-track
          d={Y_PATH}
          transform={STACKED}
          fill="currentColor"
          className="opacity-15"
        />
        <g data-intro-fill style={{ clipPath: FILL_EMPTY }}>
          <path
            data-intro-y="left"
            d={Y_PATH}
            transform={STACKED}
            fill="currentColor"
          />
          <path
            data-intro-y="right"
            d={Y_PATH}
            transform={STACKED}
            fill="currentColor"
          />
        </g>
      </svg>
      <NameCover />
      <LoadCount percent={percent} />
    </div>
  )
}
