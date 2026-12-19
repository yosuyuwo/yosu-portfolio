import { Suspense } from "react"
import { ArrowRightIcon } from "lucide-react"

import { TransitionLink } from "@/app/_components/transition-link"
import { skipIntro } from "@/app/_lib/intro-visit"
import type { WorkItem } from "@/app/_lib/work-item"
import { workYear } from "@/app/_lib/work-year"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import { workMeta } from "../_lib/work-meta"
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
import { HeroPlaceholder } from "./hero-placeholder"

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
  isGlimpse,
}: {
  work: WorkItem
  isNear: boolean
  isGlimpse: boolean
}) {
  const entry = heroEntryFor(work.slug)
  return (
    <>
      <div
        data-wipe-face
        className="min-h-0 flex-1 [&>[data-hero-block]]:h-full [&>[data-hero-block]]:min-h-0"
      >
        {isNear ? (
          <WorkHero work={work} entry={entry} isGlimpse={isGlimpse} />
        ) : (
          <HeroPlaceholder work={work} entry={entry} />
        )}
      </div>
      <div data-wipe-seam className="shrink-0 bg-background">
        {isNear ? (
          <StackStrip
            work={work}
            action={
              <>
                <span className="shrink-0 text-sm text-muted-foreground tabular-nums">
                  <span className="max-md:hidden">{workMeta(work)}</span>
                  <span className="md:hidden">{workYear(work)}</span>
                </span>
                <TransitionLink
                  href={`/work/${work.slug}`}
                  // the work page mounts its own overlay, which would replay the first-visit intro
                  onClick={skipIntro}
                  className={cn(buttonVariants(), "group shrink-0")}
                >
                  Case study
                  <ArrowRightIcon
                    aria-hidden
                    className="size-3.5 transition-transform duration-normal ease-out-expo group-hover:translate-x-0.5"
                  />
                </TransitionLink>
              </>
            }
          />
        ) : (
          <div style={{ height: STRIP_HEIGHT }} />
        )}
      </div>
    </>
  )
}
