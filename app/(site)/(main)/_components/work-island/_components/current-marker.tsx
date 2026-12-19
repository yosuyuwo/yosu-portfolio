"use client"

// the drop of glass behind the current work's name; it slides to the next name as the deck moves.

import { useLayoutEffect, useRef, type RefObject } from "react"
import gsap from "gsap"

import type { CarouselApi } from "@/components/ui/carousel"

import { LENS_RADIUS_PX } from "../_lib/glass-maps"
import type { MoveLens } from "./liquid-glass"

const SLIDE_S = 0.6
const FADE_S = 0.3
const EDGE_FADE_PX = 24

type Spot = { x: number; width: number; opacity: number }

let measureCount = 0

// the glass isn't clipped by the carousel, so the lens fades as the marker slides past its edge
function shownWithin(viewport: DOMRect, left: number, width: number): number {
  const hidden = Math.max(
    viewport.left - left,
    left + width - viewport.right,
    0
  )
  return Math.max(0, 1 - hidden / EDGE_FADE_PX)
}

// sits in a positioned row; the glass under it is told where it is on every frame
export function CurrentMarker({
  currentSlug,
  api,
  moveLensRef,
}: {
  currentSlug: string | null
  api: CarouselApi
  moveLensRef: RefObject<MoveLens | null>
}) {
  const markerRef = useRef<HTMLDivElement>(null)
  const hasDrawnRef = useRef(false)
  const spotRef = useRef<Spot>({ x: 0, width: 0, opacity: 0 })

  useLayoutEffect(() => {
    const marker = markerRef.current
    const list = marker?.parentElement
    if (!marker || !list || !api) return
    const spot = spotRef.current
    const current =
      list.querySelector<HTMLElement>("[aria-current]")?.parentElement
    const isStill = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    // read once per slide, not per frame: a read after the deck has moved its panels lays out the whole page again
    let measured = 0
    let row = new DOMRect()
    let viewport = new DOMRect()
    let rowHeight = 0
    const measure = () => {
      measureCount += 1
      measured = measureCount
      row = list.getBoundingClientRect()
      viewport = api.rootNode().getBoundingClientRect()
      rowHeight = list.offsetHeight
    }
    measure()

    const draw = () => {
      marker.style.transform = `translateX(${spot.x}px)`
      marker.style.width = `${spot.width}px`
      marker.style.opacity = String(spot.opacity)
      const left = row.left + spot.x
      moveLensRef.current?.({
        left,
        top: row.top,
        width: spot.width,
        height: rowHeight,
        opacity: spot.opacity * shownWithin(viewport, left, spot.width),
        measured,
      })
    }
    const place = () => {
      measure()
      if (current)
        gsap.set(spot, { x: current.offsetLeft, width: current.offsetWidth })
      draw()
    }
    const handleScroll = () => {
      measure()
      draw()
    }

    // coming back from the intro or footer it fades in on the spot instead of sliding over
    if (current && spot.opacity === 0) {
      // a page that opens on a work shows its marker from the start
      if (!hasDrawnRef.current) spot.opacity = 1
      place()
    }
    hasDrawnRef.current = true
    const slide = gsap.to(spot, {
      ...(current
        ? { x: current.offsetLeft, width: current.offsetWidth, opacity: 1 }
        : { opacity: 0 }),
      duration: isStill ? 0 : current ? SLIDE_S : FADE_S,
      ease: "expo.out",
      onUpdate: draw,
    })

    let isFirst = true
    const observer = new ResizeObserver(() => {
      // observing reports once straight away, which would cut the slide short
      if (isFirst) {
        isFirst = false
        return
      }
      slide.progress(1)
      place()
    })
    observer.observe(list)
    if (current) observer.observe(current)
    api.on("scroll", handleScroll)
    return () => {
      observer.disconnect()
      api.off("scroll", handleScroll)
      slide.kill()
    }
  }, [currentSlug, api, moveLensRef])

  return (
    <div
      ref={markerRef}
      role="presentation"
      data-current-marker
      style={{ borderRadius: LENS_RADIUS_PX }}
      className="pointer-events-none absolute inset-y-0 left-0 bg-foreground/5 opacity-0 shadow-[inset_0_1px_0_var(--glass-rim),inset_0_0_6px_var(--glass-glow)] ring-1 ring-foreground/10 ring-inset"
    />
  )
}
