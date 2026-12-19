"use client"

// the coloured block every hero sits in, with the drift its content follows as it scrolls off.

import { useEffect, useRef } from "react"
import type { CSSProperties, ReactNode } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

import type { HeroTheme } from "../../../_types/case-study"

const TONES: Record<HeroTheme["tone"], CSSProperties> = {
  dark: {
    "--hero-fg": "#ffffff",
    "--hero-muted": "rgb(255 255 255 / 0.58)",
  } as CSSProperties,
  light: {
    "--hero-fg": "#16202c",
    "--hero-muted": "rgb(22 32 44 / 0.62)",
  } as CSSProperties,
}

export type HeroMode = "page" | "teaser" | "section"

const PARALLAX_RATIO = 0.3
// a touch scroll runs off the main thread, so a scripted drift lags a frame behind it and shudders
const PARALLAX_MEDIA =
  "(prefers-reduced-motion: no-preference) and (pointer: fine)"

gsap.registerPlugin(ScrollTrigger)

// the hero's content drifts down as it scrolls off; at rest (a parked teaser included) it sits at 0
function useHeroParallax(isEnabled: boolean) {
  const heroRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const hero = heroRef.current
    if (!hero || !isEnabled) return
    const layers = hero.querySelectorAll("[data-hero-parallax]")
    const mm = gsap.matchMedia()
    mm.add(PARALLAX_MEDIA, () => {
      gsap.to(layers, {
        y: () => hero.offsetHeight * PARALLAX_RATIO,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: true,
          invalidateOnRefresh: true,
        },
      })
    })
    return () => mm.revert()
  }, [isEnabled])
  return heroRef
}

export function HeroFrame({
  theme,
  mode,
  foot,
  children,
}: {
  theme: HeroTheme
  mode: HeroMode
  // held at the hero's foot, outside the drifting layer
  foot?: ReactNode
  children: ReactNode
}) {
  const isPage = mode === "page"
  // a "section" hero sits in a fixed stage, with no page scroll to drift against
  const heroRef = useHeroParallax(mode !== "section")

  return (
    <div
      ref={heroRef}
      data-hero-block
      {...(isPage ? { "data-case-hero": "", "data-handoff-anchor": "" } : {})}
      className="relative h-[calc(100dvh-3.5rem-4.5rem)] min-h-[40rem] overflow-hidden text-[var(--hero-fg)] lg:h-[calc(100dvh-4.5rem)]"
      style={{ ...TONES[theme.tone], background: theme.surface }}
    >
      <div data-hero-parallax className="relative flex h-full flex-col">
        {children}
      </div>
      {foot}
    </div>
  )
}
