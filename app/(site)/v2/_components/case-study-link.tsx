"use client"

// the deck's way into a work page: the button leaves, its neighbours close the gap, and the same hero carries on there.

import { useRef } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import gsap from "gsap"
import { ArrowRightIcon } from "lucide-react"

import { skipIntro } from "@/app/_lib/intro-visit"
import { beginStillRoute } from "@/app/_lib/reveal-page"
import { liftVideo } from "@/app/_lib/video-handoff"
import { prefersReducedMotion } from "@/app/_lib/webgl"
import type { WorkItem } from "@/app/_lib/work-item"
import { workYear } from "@/app/_lib/work-year"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import { beginReplicaHandoff } from "../../(chrome)/work/[slug]/_components/schedule-replica"
import { beginHeroHandoff } from "../../(chrome)/work/[slug]/_lib/hero-handoff"
import { workMeta } from "../_lib/work-meta"
import { beginHomeArrival } from "../work/_lib/home-arrival"
import { v2WorkPath } from "../work/_lib/paths"

// below this the work page starts with its video tucked into the edge
const KEEPS_VIDEO = "(min-width: 768px)"
const LEAVE = { duration: 0.45, ease: "power3.inOut" } as const

export function CaseStudyLink({ work }: { work: WorkItem }) {
  const router = useRouter()
  const linkRef = useRef<HTMLAnchorElement>(null)
  const metaRef = useRef<HTMLSpanElement>(null)
  const yearRef = useRef<HTMLSpanElement>(null)
  const isLeavingRef = useRef(false)
  const href = v2WorkPath(work.slug)

  function heroVideo(): HTMLElement | null {
    const panel = linkRef.current?.closest("[data-panel]")
    return panel?.querySelector<HTMLElement>("[data-hero-video]") ?? null
  }

  function open() {
    const card = heroVideo()
    const isCarried = card !== null && window.matchMedia(KEEPS_VIDEO).matches
    if (isCarried) liftVideo(card, card.querySelector("button") ?? undefined)
    beginReplicaHandoff()
    beginHeroHandoff()
    beginHomeArrival({ isVideoCarried: isCarried })
    beginStillRoute()
    router.push(href, { scroll: false })
  }

  function leave(link: HTMLElement, meta: HTMLElement) {
    const gap =
      link.getBoundingClientRect().right - meta.getBoundingClientRect().right
    const tl = gsap
      .timeline({ defaults: LEAVE, onComplete: open })
      .to(link, { autoAlpha: 0, scale: 0.9, duration: 0.25, ease: "power2.in" })
      // the work page's bar has no year on a narrow screen
      .to(yearRef.current, { autoAlpha: 0, duration: 0.25 }, 0)
      .to(meta, { x: gap }, 0.1)
    if (!window.matchMedia(KEEPS_VIDEO).matches)
      tl.to(heroVideo(), { x: "130%" }, 0)
  }

  return (
    <>
      <span
        ref={metaRef}
        className="shrink-0 text-sm text-muted-foreground tabular-nums"
      >
        <span className="max-md:hidden">{workMeta(work)}</span>
        <span ref={yearRef} className="md:hidden">
          {workYear(work)}
        </span>
      </span>
      <Link
        ref={linkRef}
        href={href}
        data-case-study-link
        // the work page mounts its own overlay, which would replay the first-visit intro
        onClick={skipIntro}
        onNavigate={(event) => {
          const link = linkRef.current
          const meta = metaRef.current
          if (!link || !meta || prefersReducedMotion()) return
          event.preventDefault()
          if (isLeavingRef.current) return
          isLeavingRef.current = true
          leave(link, meta)
        }}
        className={cn(buttonVariants(), "group shrink-0")}
      >
        Case study
        <ArrowRightIcon
          aria-hidden
          className="size-3.5 transition-transform duration-normal ease-out-expo group-hover:translate-x-0.5"
        />
      </Link>
    </>
  )
}
