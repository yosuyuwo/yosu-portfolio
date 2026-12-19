"use client"

// what stays put while moving between work pages: the island above and the deck's footer below.

import {
  useMemo,
  useRef,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from "react"
import { useParams, useRouter } from "next/navigation"

import { usePageTransition } from "@/app/_hooks/use-page-transition"
import { skipIntro } from "@/app/_lib/intro-visit"
import { WORK_HOME_PATH } from "@/app/_lib/nav"
import { prefersReducedMotion } from "@/app/_lib/webgl"
import type { WorkItem } from "@/app/_lib/work-item"

import { BackdropInContext } from "../[slug]/_components/case-study-hero/_hooks/use-backdrop-enter"
import { FooterPanel } from "../../_components/footer-panel"
import { WorkIsland } from "../../_components/work-island"
import { toIslandWork } from "../../_lib/island-work"
import { useArrivalGlide } from "../_hooks/use-arrival-glide"
import { useHeroUnderIsland } from "../_hooks/use-hero-under-island"
import { useInView } from "../_hooks/use-in-view"
import { useScrollDock } from "../_hooks/use-scroll-dock"
import { useWorkWipe } from "../_hooks/use-work-wipe"
import { workPath } from "../_lib/paths"
import { WorkWipe } from "./work-wipe"

// links to the other works all wipe, except the next hero at the page's end, which scrolls into place itself
const PAGE_HANDOFF = "[data-next-project]"

function isPlainClick(event: MouseEvent): boolean {
  const { button, metaKey, ctrlKey, shiftKey, altKey } = event
  return button === 0 && !metaKey && !ctrlKey && !shiftKey && !altKey
}

export function DetailChrome({
  works,
  children,
}: {
  works: readonly WorkItem[]
  children: ReactNode
}) {
  const { slug } = useParams<{ slug: string }>()
  const router = useRouter()
  const { fadeTo } = usePageTransition()
  const footerRef = useRef<HTMLDivElement>(null)
  const isFooterNear = useInView(footerRef, { rootMargin: "100% 0px" })
  const { isMinimized, restore } = useScrollDock()
  useArrivalGlide()
  const heroSlug = useHeroUnderIsland(slug)
  const { wipe, isArriving, wipeTo, handlePassIsland, handleLanded } =
    useWorkWipe(slug)
  const surfaceSlug = wipe?.hasPassedIsland ? wipe.work.slug : heroSlug
  const islandWorks = useMemo(
    () =>
      works.map((work) => ({
        ...toIslandWork(work),
        href: workPath(work.slug),
      })),
    [works]
  )

  // true when the click is taken care of, so the link itself must not navigate
  function wipeFrom(event: MouseEvent, href: string): boolean {
    const work = works.find((item) => workPath(item.slug) === href)
    if (!work || work.slug === slug || prefersReducedMotion()) return false
    event.preventDefault()
    skipIntro()
    wipeTo(work)
    return true
  }

  // capture: Next's Link and the title flip both stand down once the click is prevented
  function handlePageClick(event: MouseEvent<HTMLDivElement>) {
    if (!isPlainClick(event) || !(event.target instanceof Element)) return
    const href = event.target.closest("a")?.getAttribute("href")
    if (href && !event.target.closest(PAGE_HANDOFF)) wipeFrom(event, href)
  }

  // the island's links are plain anchors, so nothing fetches the next page until asked; a hover or a touch starts it before the wipe does
  function handleIslandIntent(event: PointerEvent<HTMLDivElement>) {
    if (!(event.target instanceof Element)) return
    const href = event.target.closest("a")?.getAttribute("href")
    if (href?.startsWith("/work/")) router.prefetch(href)
  }

  function handleIslandClick(event: MouseEvent<HTMLDivElement>) {
    if (!isPlainClick(event) || !(event.target instanceof Element)) return
    const href = event.target.closest("a")?.getAttribute("href")
    if (!href) return
    if (
      event.target.closest("[data-dragged]") ||
      href === window.location.pathname
    ) {
      event.preventDefault()
      return
    }
    if (wipeFrom(event, href)) return
    skipIntro()
    fadeTo(event, href)
  }

  return (
    <div className="[--container-6xl:100vw]">
      <div
        onClickCapture={handleIslandClick}
        onPointerOverCapture={handleIslandIntent}
        onPointerDownCapture={handleIslandIntent}
      >
        <WorkIsland
          works={islandWorks}
          currentSlug={wipe?.work.slug ?? slug}
          surfaceSlug={surfaceSlug}
          isAtTop={false}
          isHintingTop={false}
          isMinimized={isMinimized}
          onRestore={restore}
          homeHref={WORK_HOME_PATH}
        />
      </div>
      <BackdropInContext value={!isArriving}>
        <div onClickCapture={handlePageClick}>{children}</div>
      </BackdropInContext>
      {wipe ? (
        <WorkWipe
          key={wipe.work.slug}
          work={wipe.work}
          onPassIsland={handlePassIsland}
          onLanded={handleLanded}
        />
      ) : null}
      <div
        ref={footerRef}
        className="h-dvh min-h-[40rem] [&>footer]:overflow-visible"
      >
        <FooterPanel isNear={isFooterNear} />
      </div>
    </div>
  )
}
