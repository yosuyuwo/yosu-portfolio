"use client"

// the work's hero, rendered as the page header or as the "next project" teaser that hands off to it.

import { useEffect, useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import type { CSSProperties, ReactNode } from "react"
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"

import { TransitionLink } from "@/app/_components/transition-link"
import { CONTENT_COLUMN } from "@/app/_lib/page-grid"
import type { WorkItem } from "@/app/_lib/work-item"
import { cn } from "@/lib/utils"

import {
  AbiGradient,
  AbiGrain,
  AbiHeroBody,
  AbiHeroLine,
} from "./_components/abi-gradient"
import { GaianaRunway } from "./_components/gaiana-runway"
import { PlainHeroLine } from "./_components/hero-line"
import { MorfolabsGlitch } from "./_components/morfolabs-glitch"
import { RallyrMission } from "./_components/rallyr-mission"
import { TerbitHeroLine, TerbitSummit } from "./_components/terbit-summit"
import { WilmotsFloor } from "./_components/wilmots-floor"
import type { CaseStudyEntry, HeroTheme } from "../../_types/case-study"
import { FloatingVideo } from "./_components/floating-video"
import { ScheduleReplica } from "../schedule-replica"
import { StackStrip } from "./_components/stack-strip"
import {
  BackdropInContext,
  useBackdropEnter,
} from "./_hooks/use-backdrop-enter"
import { useOverlayDone } from "./_hooks/use-hero-enter"

const EDGE_FADE =
  "linear-gradient(to bottom, transparent, #000 9rem, #000 calc(100% - 10rem), transparent)"
const LABEL_ROW =
  "flex h-5 items-center gap-1.5 text-sm text-[var(--hero-muted)]"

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

export type HeroMode = "page" | "teaser"

const PARALLAX_RATIO = 0.3

gsap.registerPlugin(ScrollTrigger)

// the hero's content drifts down as it scrolls off; at rest (a parked teaser included) it sits at 0
function useHeroParallax() {
  const heroRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return
    const layers = hero.querySelectorAll("[data-hero-parallax]")
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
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
  }, [])
  return heroRef
}

function BackLink() {
  return (
    <TransitionLink
      data-intro-back
      href="/"
      className={cn(
        LABEL_ROW,
        "w-fit transition-colors duration-fast hover:text-[var(--hero-fg)]"
      )}
    >
      <ArrowLeftIcon aria-hidden className="size-3.5" />
      Back to home
    </TransitionLink>
  )
}

function NextLabel() {
  return (
    <span
      data-handoff-fade
      className={cn(
        LABEL_ROW,
        "transition-colors duration-fast group-hover:text-[var(--hero-fg)] group-focus-visible:text-[var(--hero-fg)]"
      )}
    >
      Next project
      <ArrowRightIcon
        aria-hidden
        className="size-3.5 transition-transform duration-normal ease-out-expo group-hover:translate-x-1"
      />
    </span>
  )
}

function ElevateHeroBody({
  title,
  contribution,
  as: Title,
}: {
  title: string
  contribution: string
  as: "h1" | "h2"
}) {
  return (
    <>
      <Title className="sr-only">{title}</Title>
      <p
        className={cn(
          CONTENT_COLUMN,
          "relative z-10 mt-12 text-base leading-relaxed text-pretty text-[var(--hero-fg)] md:mt-16 md:text-lg"
        )}
      >
        <span className="block max-w-[46ch]">{contribution}</span>
      </p>
      <div
        className="relative mt-4 min-h-0 flex-1 overflow-hidden"
        style={{ maskImage: EDGE_FADE }}
      >
        <ScheduleReplica className={cn(CONTENT_COLUMN, "pt-16")} />
      </div>
    </>
  )
}

export function HeroBlock({
  work,
  entry,
  mode,
}: {
  work: WorkItem
  entry: CaseStudyEntry
  mode: HeroMode
}) {
  const { hero } = entry
  const isPage = mode === "page"
  const label: ReactNode = isPage ? <BackLink /> : <NextLabel />
  const body = {
    title: work.title,
    contribution: entry.contribution,
    as: isPage ? ("h1" as const) : ("h2" as const),
  }
  const heroRef = useHeroParallax()

  return (
    <div
      ref={heroRef}
      data-hero-block
      {...(isPage ? { "data-case-hero": "", "data-handoff-anchor": "" } : {})}
      className="relative h-[calc(100dvh-3.5rem-4.5rem)] min-h-[40rem] overflow-hidden text-[var(--hero-fg)] lg:h-[calc(100dvh-4.5rem)]"
      style={{ ...TONES[hero.tone], background: hero.surface }}
    >
      <div data-hero-parallax className="relative flex h-full flex-col">
        {hero.visual === "abi-gradient" ? (
          <>
            <AbiGradient className="absolute inset-0" />
            <AbiHeroBody {...body} />
            <AbiGrain />
          </>
        ) : null}
        {hero.visual === "terbit-summit" ? <TerbitSummit {...body} /> : null}
        {hero.visual === "morfolabs-glitch" ? (
          <MorfolabsGlitch {...body} />
        ) : null}
        {hero.visual === "wilmots-floor" ? <WilmotsFloor {...body} /> : null}
        {hero.visual === "gaiana-runway" ? <GaianaRunway {...body} /> : null}
        <div className={cn(CONTENT_COLUMN, "relative z-10 pt-10 md:pt-16")}>
          {label}
        </div>
        {hero.visual === "elevate-schedule" ? (
          <ElevateHeroBody {...body} />
        ) : null}
        {hero.visual === "rallyr-mission" ? <RallyrMission {...body} /> : null}
      </div>
      {hero.visual === "abi-gradient" ? (
        <AbiHeroLine contribution={entry.contribution} />
      ) : null}
      {hero.visual === "terbit-summit" ? (
        <TerbitHeroLine contribution={entry.contribution} />
      ) : null}
      {hero.visual === "morfolabs-glitch" || hero.visual === "gaiana-runway" ? (
        <PlainHeroLine contribution={entry.contribution} />
      ) : null}
    </div>
  )
}

export function CaseStudyHero({
  work,
  entry,
  next,
}: {
  work: WorkItem
  entry: CaseStudyEntry
  next: WorkItem
}) {
  const headerRef = useRef<HTMLElement>(null)
  const introRef = useRef<gsap.core.Timeline | null>(null)
  const isBackdropIn = useBackdropEnter(headerRef, useOverlayDone())

  useLayoutEffect(() => {
    const header = headerRef.current
    if (!header) return
    const pick = (attr: string) => header.querySelectorAll(`[${attr}]`)
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      introRef.current = gsap
        .timeline({ paused: true, delay: 0.15, defaults: { ease: "expo.out" } })
        .from(pick("data-intro-back"), { x: -12, autoAlpha: 0, duration: 0.9 })
        .from(
          pick("data-intro-stack"),
          { y: 14, autoAlpha: 0, duration: 0.8, stagger: 0.06 },
          0.1
        )
        .from(
          pick("data-intro-visit"),
          { y: 14, autoAlpha: 0, scale: 0.96, duration: 0.9 },
          0.25
        )
    })
    return () => {
      introRef.current = null
      mm.revert()
    }
  }, [])

  useLayoutEffect(() => {
    if (isBackdropIn) introRef.current?.play()
  }, [isBackdropIn])

  return (
    <BackdropInContext value={isBackdropIn}>
      <header ref={headerRef}>
        <HeroBlock work={work} entry={entry} mode="page" />
        <StackStrip work={work} />
        <FloatingVideo work={work} next={next} />
      </header>
    </BackdropInContext>
  )
}
