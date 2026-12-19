"use client"

// "next project" as the next work's own hero, scrolled into the header slot before navigating.

import { useRef } from "react"
import Link from "next/link"

import { usePageTransition } from "@/app/_hooks/use-page-transition"
import type { WorkItem } from "@/app/_lib/work-item"

import { HeroBlock } from "./case-study-hero"
import type { CaseStudyEntry } from "../_types/case-study"
import { beginHeroHandoff } from "../_lib/hero-handoff"
import { beginReplicaHandoff } from "./schedule-replica"

// the case-study hero is the first thing in <main>, so it lands flush at the top
const HERO_SLOT = 0

export function NextCaseStudy({
  work,
  entry,
  href = `/work/${work.slug}`,
}: {
  work: WorkItem
  entry: CaseStudyEntry
  href?: string
}) {
  const sectionRef = useRef<HTMLElement>(null)
  const { handOffTo } = usePageTransition()

  return (
    // min-h-svh lets the page scroll far enough to park the hero at the top
    <section ref={sectionRef} data-next-project className="min-h-svh">
      <Link
        href={href}
        onNavigate={(event) => {
          beginReplicaHandoff()
          beginHeroHandoff()
          if (sectionRef.current)
            handOffTo(event, href, sectionRef.current, HERO_SLOT)
        }}
        className="group block focus-visible:outline-none"
      >
        <HeroBlock work={work} entry={entry} mode="teaser" />
      </Link>
    </section>
  )
}
