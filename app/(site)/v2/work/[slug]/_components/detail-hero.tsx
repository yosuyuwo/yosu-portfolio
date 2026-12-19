"use client"

import { useState } from "react"

import type { WorkItem } from "@/app/_lib/work-item"
import { cn } from "@/lib/utils"

import { HeroBlock } from "../../../../(chrome)/work/[slug]/_components/case-study-hero"
import { FloatingVideo } from "../../../../(chrome)/work/[slug]/_components/case-study-hero/_components/floating-video"
import { useBackdropIn } from "../../../../(chrome)/work/[slug]/_components/case-study-hero/_hooks/use-backdrop-enter"
import { heroEntryFor } from "../../../../(chrome)/work/[slug]/_lib/hero-entries"
import { CLEAR_FOOT } from "../../../_components/work-panel"
import { isHomeArrival, isVideoArriving } from "../../_lib/home-arrival"
import { previewPath } from "../../../_lib/preview-path"
import { DetailStrip } from "../../_components/detail-strip"

export function DetailHero({ work, next }: { work: WorkItem; next: WorkItem }) {
  const entry = heroEntryFor(work.slug)
  // false right after a wipe, which leaves only the hero's colour on screen
  const isIn = useBackdropIn()
  const [isFromHome] = useState(isHomeArrival)
  const [hasCarriedVideo] = useState(isVideoArriving)

  return (
    <header>
      <div
        data-hero-of={work.slug}
        data-from-deck={isFromHome ? "" : undefined}
        // the island leads home, so the hero's own back link only keeps its space
        className={cn(
          "relative [&_[data-intro-back]]:invisible [&>[data-hero-block]]:h-[calc(100dvh-4.5rem)] [&>[data-hero-block]>*]:transition-opacity [&>[data-hero-block]>*]:duration-slow",
          !isIn && "[&>[data-hero-block]>*]:opacity-0"
        )}
      >
        <HeroBlock work={work} entry={entry} mode="page" />
      </div>
      <DetailStrip work={work} />
      <FloatingVideo
        work={work}
        next={next}
        overHero={{
          hasLineBelow: !CLEAR_FOOT.has(entry.hero.visual),
          carriedSrc: hasCarriedVideo ? previewPath(work.slug) : undefined,
        }}
      />
    </header>
  )
}
