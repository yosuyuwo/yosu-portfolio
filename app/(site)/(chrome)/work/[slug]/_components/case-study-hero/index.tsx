"use client"

// the work's hero, rendered as the page header or as the "next project" teaser that hands off to it.

import { useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import type { ReactNode } from "react"
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"

import { TransitionLink } from "@/app/_components/transition-link"
import { WORK_HOME_PATH } from "@/app/_lib/nav"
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
import { HeroFrame, type HeroMode } from "./_components/hero-frame"
import { PlainHeroLine } from "./_components/hero-line"
import { MorfolabsGlitch } from "./_components/morfolabs-glitch"
import { RallyrMission } from "./_components/rallyr-mission"
import { TerbitHeroLine, TerbitSummit } from "./_components/terbit-summit"
import { WilmotsFloor } from "./_components/wilmots-floor"
import type { CaseStudyEntry } from "../../_types/case-study"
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

function BackLink() {
  return (
    <TransitionLink
      data-intro-back
      href={WORK_HOME_PATH}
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

function heroLabel(mode: HeroMode): ReactNode {
  if (mode === "page") return <BackLink />
  if (mode === "teaser") return <NextLabel />
  // keeps the label's line, so the content sits where the work page has it
  return <span aria-hidden className={LABEL_ROW} />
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
  isGlimpse = false,
}: {
  work: WorkItem
  entry: CaseStudyEntry
  mode: HeroMode
  // a section hero whose top shows under the home intro, before it is scrolled to
  isGlimpse?: boolean
}) {
  const { hero } = entry
  const isPage = mode === "page"
  const body = {
    title: work.title,
    contribution: entry.contribution,
    as: isPage ? ("h1" as const) : ("h2" as const),
  }
  const foot = (
    <>
      {hero.visual === "abi-gradient" ? (
        <AbiHeroLine contribution={entry.contribution} />
      ) : null}
      {hero.visual === "terbit-summit" ? (
        <TerbitHeroLine contribution={entry.contribution} />
      ) : null}
      {hero.visual === "morfolabs-glitch" || hero.visual === "gaiana-runway" ? (
        <PlainHeroLine contribution={entry.contribution} />
      ) : null}
    </>
  )

  return (
    <HeroFrame theme={hero} mode={mode} foot={foot}>
      {hero.visual === "abi-gradient" ? (
        <>
          <AbiGradient className="absolute inset-0" />
          <AbiHeroBody {...body} />
          <AbiGrain />
        </>
      ) : null}
      {hero.visual === "terbit-summit" ? (
        <TerbitSummit
          {...body}
          isStaged={mode === "section"}
          isGlimpse={isGlimpse}
        />
      ) : null}
      {hero.visual === "morfolabs-glitch" ? (
        <MorfolabsGlitch {...body} />
      ) : null}
      {hero.visual === "wilmots-floor" ? (
        <WilmotsFloor {...body} isInteractive={mode !== "teaser"} />
      ) : null}
      {hero.visual === "gaiana-runway" ? <GaianaRunway {...body} /> : null}
      <div className={cn(CONTENT_COLUMN, "relative z-10 pt-10 md:pt-16")}>
        {heroLabel(mode)}
      </div>
      {hero.visual === "elevate-schedule" ? (
        <ElevateHeroBody {...body} />
      ) : null}
      {hero.visual === "rallyr-mission" ? <RallyrMission {...body} /> : null}
    </HeroFrame>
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
