import { Suspense } from "react"

import type { WorkItem } from "@/app/_lib/work-item"

import { LazyHeroBlock } from "../_lib/lazy-panels"
import { HeroFrame } from "../../(chrome)/work/[slug]/_components/case-study-hero/_components/hero-frame"
import {
  StackStrip,
  STRIP_HEIGHT,
} from "../../(chrome)/work/[slug]/_components/case-study-hero/_components/stack-strip"
import {
  TerbitHeroLine,
  TerbitSummit,
} from "../../(chrome)/work/[slug]/_components/case-study-hero/_components/terbit-summit"
import {
  heroEntryFor,
  type HeroEntry,
} from "../../(chrome)/work/[slug]/_lib/hero-entries"
import type { HeroTheme } from "../../(chrome)/work/[slug]/_types/case-study"
import { CaseStudyLink } from "./case-study-link"
import { HeroPlaceholder } from "./hero-placeholder"
import { HeroVideo } from "./hero-video"

// these carry their line at the top or in the middle, so the bottom corner is free
export const CLEAR_FOOT: ReadonlySet<HeroTheme["visual"]> = new Set([
  "wilmots-floor",
  "rallyr-mission",
  "elevate-schedule",
])

function WorkHero({
  work,
  entry,
  isGlimpse,
}: {
  work: WorkItem
  entry: HeroEntry
  isGlimpse: boolean
}) {
  // the first work shows under the intro, so its hero is the only one the page starts with
  if (entry.hero.visual === "terbit-summit") {
    return (
      <HeroFrame
        theme={entry.hero}
        mode="section"
        foot={<TerbitHeroLine contribution={entry.contribution} />}
      >
        <TerbitSummit
          title={work.title}
          as="h2"
          isStaged
          isGlimpse={isGlimpse}
        />
      </HeroFrame>
    )
  }
  return (
    <Suspense fallback={<HeroPlaceholder work={work} entry={entry} />}>
      <LazyHeroBlock
        work={work}
        entry={entry}
        mode="section"
        isGlimpse={isGlimpse}
      />
    </Suspense>
  )
}

export function WorkPanel({
  work,
  isNear,
  isActive,
  isGlimpse,
}: {
  work: WorkItem
  isNear: boolean
  isActive: boolean
  isGlimpse: boolean
}) {
  const entry = heroEntryFor(work.slug)
  return (
    <>
      <div
        data-wipe-face
        className="relative min-h-0 flex-1 [&>[data-hero-block]]:h-full [&>[data-hero-block]]:min-h-0"
      >
        {isNear ? (
          <>
            <WorkHero work={work} entry={entry} isGlimpse={isGlimpse} />
            <HeroVideo
              work={work}
              isActive={isActive}
              hasLineBelow={!CLEAR_FOOT.has(entry.hero.visual)}
            />
          </>
        ) : (
          <HeroPlaceholder work={work} entry={entry} />
        )}
      </div>
      <div data-wipe-seam className="shrink-0 bg-background">
        {isNear ? (
          <StackStrip work={work} action={<CaseStudyLink work={work} />} />
        ) : (
          <div style={{ height: STRIP_HEIGHT }} />
        )}
      </div>
    </>
  )
}
