"use client"

// the next work's stack bar drops down the screen with that work's hero colour behind it, and lands where the next page has its own bar.

import { useEffect, useLayoutEffect, useRef } from "react"
import gsap from "gsap"

import type { WorkItem } from "@/app/_lib/work-item"

import { heroEntryFor } from "../[slug]/_lib/hero-entries"
import { ISLAND_MIDDLE_PX } from "../_lib/island-middle"
import { DetailStrip } from "./detail-strip"

const WIPE = { duration: 1.1, ease: "power3.inOut" } as const

export function WorkWipe({
  work,
  onPassIsland,
  onLanded,
}: {
  work: WorkItem
  // the hero colour, not the bar, is now behind the island
  onPassIsland: () => void
  onLanded: () => void
}) {
  const panelRef = useRef<HTMLDivElement>(null)
  const surfaceRef = useRef<HTMLDivElement>(null)
  const handlersRef = useRef({ onPassIsland, onLanded })
  useEffect(() => {
    handlersRef.current = { onPassIsland, onLanded }
  })

  useLayoutEffect(() => {
    const panel = panelRef.current
    const surface = surfaceRef.current
    if (!panel || !surface) return
    let hasPassed = false
    // measured once: reading the panel back on every frame makes the browser recalculate styles mid-animation
    const panelHeight = panel.offsetHeight
    const surfaceHeight = surface.offsetHeight
    const tween = gsap.fromTo(
      panel,
      { yPercent: -100 },
      {
        yPercent: 0,
        ...WIPE,
        onUpdate: () => {
          if (hasPassed) return
          const top = (gsap.getProperty(panel, "yPercent") as number) / 100
          hasPassed = top * panelHeight + surfaceHeight > ISLAND_MIDDLE_PX
          if (hasPassed) handlersRef.current.onPassIsland()
        },
        onComplete: () => handlersRef.current.onLanded(),
      }
    )
    // Lenis listens on the window, so the page underneath would still scroll
    const holdScroll = (event: WheelEvent) => {
      event.preventDefault()
      event.stopPropagation()
    }
    panel.addEventListener("wheel", holdScroll, { passive: false })
    return () => {
      tween.kill()
      panel.removeEventListener("wheel", holdScroll)
    }
  }, [])

  return (
    <div
      ref={panelRef}
      data-work-wipe
      className="fixed inset-x-0 top-0 z-40 touch-none"
    >
      <div inert>
        <div
          ref={surfaceRef}
          className="h-[calc(100dvh-4.5rem)] min-h-[40rem]"
          style={{ background: heroEntryFor(work.slug).hero.surface }}
        />
        <div className="bg-background">
          <DetailStrip work={work} />
        </div>
      </div>
    </div>
  )
}
