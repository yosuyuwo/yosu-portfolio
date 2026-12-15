"use client"

// PROTOTYPE: the work's hero, rendered as the page header or as the "next project" teaser that hands off to it.

import { useLayoutEffect, useRef, useState } from "react"
import gsap from "gsap"
import type { CSSProperties, ReactNode } from "react"
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"

import { TransitionLink } from "@/app/_components/transition-link"
import { WorkCoverMedia } from "@/app/_components/work-cover-media"
import { CONTENT_COLUMN } from "@/app/_lib/page-grid"
import type { WorkItem } from "@/app/_lib/work-item"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

import { AbiGradient, AbiHeroBody } from "./abi-hero-visual"
import type { CaseStudyEntry, HeroTheme } from "./case-study-types"
import { FloatingVideo } from "./floating-video"
import { ScheduleReplica } from "./schedule-replica"
import { StackStrip } from "./stack-strip"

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

function VideoDialog({
  work,
  open,
  onOpenChange,
}: {
  work: WorkItem
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[min(92vw,90rem)] border-0 bg-black p-0 sm:max-w-[min(92vw,90rem)]">
        <DialogTitle className="sr-only">{work.title} video</DialogTitle>
        <div className="relative aspect-video overflow-hidden squircle-lg">
          <WorkCoverMedia work={work} sizes="92vw" />
        </div>
      </DialogContent>
    </Dialog>
  )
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
  subtitle,
  as: Title,
}: {
  title: string
  subtitle: string
  as: "h1" | "h2"
}) {
  return (
    <>
      <div className={cn(CONTENT_COLUMN, "relative z-10")}>
        <div className="mt-12 flex max-w-4xl flex-col gap-6 md:mt-16">
          <Title className="font-serif text-[clamp(3rem,7.5vw,6.5rem)] leading-[0.95] font-normal tracking-[-0.03em] text-balance">
            {title}
          </Title>
          <p className="max-w-[44ch] text-lg leading-[1.4] tracking-[-0.015em] text-pretty text-[var(--hero-muted)] md:text-[1.375rem]">
            {subtitle}
          </p>
        </div>
      </div>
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
  const { study, hero } = entry
  const isPage = mode === "page"
  const label: ReactNode = isPage ? <BackLink /> : <NextLabel />
  const body = {
    title: work.title,
    subtitle: study.subtitle,
    as: isPage ? ("h1" as const) : ("h2" as const),
  }

  return (
    <div
      {...(isPage ? { "data-case-hero": "", "data-handoff-anchor": "" } : {})}
      className="relative flex h-[calc(100dvh-3.5rem-4.5rem)] min-h-[40rem] flex-col overflow-hidden text-[var(--hero-fg)] lg:h-[calc(100dvh-4.5rem)]"
      style={{ ...TONES[hero.tone], background: hero.surface }}
    >
      {hero.visual === "abi-gradient" ? (
        <>
          <AbiGradient className="absolute inset-0" />
          <AbiHeroBody {...body} />
        </>
      ) : null}
      <div className={cn(CONTENT_COLUMN, "relative z-10 pt-10 md:pt-16")}>
        {label}
      </div>
      {hero.visual === "elevate-schedule" ? (
        <ElevateHeroBody {...body} />
      ) : null}
    </div>
  )
}

export function CaseStudyHero({
  work,
  entry,
}: {
  work: WorkItem
  entry: CaseStudyEntry
}) {
  const [isVideoOpen, setVideoOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const header = headerRef.current
    if (!header) return
    const pick = (attr: string) => header.querySelectorAll(`[${attr}]`)
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({ delay: 0.15, defaults: { ease: "expo.out" } })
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
    return () => mm.revert()
  }, [])

  return (
    <header ref={headerRef}>
      <HeroBlock work={work} entry={entry} mode="page" />
      <StackStrip work={work} />
      <FloatingVideo work={work} onOpen={() => setVideoOpen(true)} />
      <VideoDialog work={work} open={isVideoOpen} onOpenChange={setVideoOpen} />
    </header>
  )
}
