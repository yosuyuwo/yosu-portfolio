"use client"

// the whole page: the intro, every work's hero and the footer as one stack, each wiping into the next.

import { useMemo, useRef } from "react"
import type { CSSProperties, MouseEvent, ReactNode } from "react"

import type { WorkItem } from "@/app/_lib/work-item"
import { cn } from "@/lib/utils"

import { toIslandWork } from "../../_lib/island-work"
import { FooterPanel } from "../footer-panel"
import { IntroPanel } from "../intro-panel"
import { WorkIsland } from "../work-island"
import { WorkPanel } from "../work-panel"
import { useOverlayDone } from "../../../(chrome)/work/[slug]/_components/case-study-hero/_hooks/use-hero-enter"
import { useBackHint } from "./_hooks/use-back-hint"
import { useDeckDock } from "./_hooks/use-deck-dock"
import { useGlimpseEnter } from "./_hooks/use-glimpse-enter"
import { useNearPanels } from "./_hooks/use-near-panels"
import { useWipeDeck } from "./_hooks/use-wipe-deck"
import { PARKED_TRANSFORM } from "./_lib/place-panels"

const INTRO_HASH = "#top"
const FOOTER_HASH = "#contact"
const PARKED: CSSProperties = {
  transform: PARKED_TRANSFORM,
  visibility: "hidden",
}

type PanelPlace = "intro" | "glimpse" | "parked"

const PANEL_CLASS: Record<PanelPlace, string> = {
  // the intro takes the top 60%, or what its content needs, and the first work shows under it
  intro: "z-3 max-h-[calc(100%-5rem)] min-h-3/5",
  // painted with the first HTML while the overlay covers it, so LCP doesn't wait for the deck to start
  glimpse:
    "bottom-0 z-2 motion-reduce:invisible [[data-intro-skip]_&]:invisible",
  parked: "bottom-0",
}

function Panel({
  label,
  place = "parked",
  children,
}: {
  label: string
  place?: PanelPlace
  children: ReactNode
}) {
  return (
    <section
      data-panel
      aria-label={label}
      style={place === "parked" ? PARKED : undefined}
      className={cn(
        "absolute inset-x-0 top-0 flex flex-col",
        PANEL_CLASS[place]
      )}
    >
      {children}
    </section>
  )
}

function isPlainClick(event: MouseEvent): boolean {
  const { button, metaKey, ctrlKey, shiftKey, altKey } = event
  return button === 0 && !metaKey && !ctrlKey && !shiftKey && !altKey
}

export function WipeDeck({ works }: { works: readonly WorkItem[] }) {
  const stageRef = useRef<HTMLElement>(null)
  const hashes = [
    INTRO_HASH,
    ...works.map((work) => `#${work.slug}`),
    FOOTER_HASH,
  ]
  const islandWorks = useMemo(() => works.map(toIslandWork), [works])
  const { isHinting, trackStep } = useBackHint()
  const dock = useDeckDock(hashes.length - 1)
  const { near, approach } = useNearPanels()
  const { activeIndex, go } = useWipeDeck(stageRef, {
    initialIndex: () => {
      const index = Math.max(0, hashes.indexOf(window.location.hash))
      approach(index)
      return index
    },
    // the browser's back button then returns to the work it left from
    onLand: (index) => {
      approach(index)
      window.history.replaceState(
        null,
        "",
        index === 0 ? window.location.pathname : hashes[index]
      )
    },
    onStep: (step) => {
      trackStep(step)
      dock.trackStep(step)
    },
  })

  const isOnIntro = activeIndex === 0
  const isNear = (index: number) => near.has(index) || index === activeIndex
  useGlimpseEnter(stageRef, useOverlayDone(), isOnIntro)

  function handleClickCapture(event: MouseEvent<HTMLDivElement>) {
    if (!isPlainClick(event) || !(event.target instanceof Element)) return
    if (event.target.closest("[data-dragged]")) {
      event.preventDefault()
      return
    }
    // the work page opens with the island down, so it comes back before the hero carries over
    if (event.target.closest("[data-case-study-link]")) dock.restore()
    const href = event.target.closest("a")?.getAttribute("href") ?? ""
    const index = hashes.indexOf(href)
    if (index === -1) return
    event.preventDefault()
    approach(index)
    go(index)
  }

  // Lenis follows hash links from a window listener, so a handled click must not reach it
  function handleClick(event: MouseEvent<HTMLDivElement>) {
    if (event.defaultPrevented) event.stopPropagation()
  }

  return (
    <div
      onClickCapture={handleClickCapture}
      onClick={handleClick}
      // every content column inside runs the full width, so the rows line up as they wipe
      className="[--container-6xl:100vw]"
    >
      <WorkIsland
        works={islandWorks}
        currentSlug={works[activeIndex - 1]?.slug ?? null}
        isAtTop={isOnIntro}
        isHintingTop={isHinting}
        isMinimized={dock.isMinimized}
        onRestore={dock.restore}
      />
      <main
        ref={stageRef}
        className="fixed inset-x-0 top-0 h-dvh touch-none overflow-hidden"
      >
        <Panel label="Introduction" place="intro">
          <IntroPanel firstWork={islandWorks[0]} />
        </Panel>
        {works.map((work, i) => (
          <Panel
            key={work.slug}
            label={work.title}
            place={i === 0 ? "glimpse" : "parked"}
          >
            <WorkPanel
              work={work}
              isNear={isNear(i + 1)}
              isActive={activeIndex === i + 1}
              isGlimpse={isOnIntro}
            />
          </Panel>
        ))}
        <Panel label="Contact">
          <FooterPanel isNear={isNear(works.length + 1)} />
        </Panel>
        {isOnIntro ? (
          <a
            href={hashes[1]}
            aria-hidden
            tabIndex={-1}
            className="absolute inset-0 z-2"
          />
        ) : null}
      </main>
    </div>
  )
}
