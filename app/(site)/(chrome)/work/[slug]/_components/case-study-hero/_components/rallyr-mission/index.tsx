"use client"

// Rallyr's hero: the one line about my part on its deep green, over a replica of the missions page whose window runs off the hero's edges, so only its corner shows.

import { useRef } from "react"

import { CONTENT_COLUMN } from "@/app/_lib/page-grid"
import { cn } from "@/lib/utils"

import { useHeroEnter } from "../../_hooks/use-hero-enter"
import { MissionsReplica } from "./_components/missions-replica"
import { useReplicaEnter } from "./_hooks/use-replica-enter"
import { NDA_NOTE } from "./_lib/missions"

export function RallyrMission({
  title,
  contribution,
  as: Title,
}: {
  title: string
  contribution: string
  as: "h1" | "h2"
}) {
  const isPage = Title === "h1"
  const rootRef = useRef<HTMLDivElement>(null)
  const { hasIntro, isEntering } = useHeroEnter(isPage, rootRef)
  useReplicaEnter(rootRef, hasIntro, isEntering)

  return (
    <div ref={rootRef} className="relative flex min-h-0 flex-1 flex-col">
      <Title className="sr-only">{title}</Title>
      <div className={cn(CONTENT_COLUMN, "relative z-10 mt-12 md:mt-16")}>
        <div className="flex max-w-[46ch] flex-col items-start gap-3">
          <p className="text-base leading-relaxed text-pretty text-[var(--hero-fg)] md:text-lg">
            {contribution}
          </p>
          <p className="rounded-md bg-[#dcfce7] px-2.5 py-1.5 text-sm font-semibold text-[#052e16]">
            {NDA_NOTE}
          </p>
        </div>
      </div>
      <div
        aria-hidden
        className={cn(CONTENT_COLUMN, "relative mt-10 min-h-0 flex-1 md:mt-14")}
      >
        <MissionsReplica />
      </div>
    </div>
  )
}
