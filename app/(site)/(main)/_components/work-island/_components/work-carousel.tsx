"use client"

// one draggable line of work names; a side fades only while names are hidden past it.

import { useEffect, useRef, useState, type ReactNode } from "react"

import {
  Carousel,
  CarouselContent,
  type CarouselApi,
} from "@/components/ui/carousel"

import { EDGE_FADE_MASK, useEdgeFades } from "../../../_lib/edge-fades"

const OPTIONS = {
  align: "center",
  dragFree: true,
  // one stop per work, so a work's index is also its stop
  containScroll: "keepSnaps",
  // the marker sits in the same row but is not a slide
  slides: "[data-slot=carousel-item]",
} as const

type Api = NonNullable<CarouselApi>

// the deck follows links before Embla can cancel the click that ends a drag, so a drag is flagged for it
function flagDrags(api: Api, root: HTMLElement): () => void {
  let isDown = false
  let timer = 0
  const down = () => {
    isDown = true
  }
  const scroll = () => {
    if (isDown) root.dataset.dragged = ""
  }
  const up = () => {
    isDown = false
    timer = window.setTimeout(() => delete root.dataset.dragged)
  }
  api.on("pointerDown", down).on("scroll", scroll).on("pointerUp", up)
  return () => {
    window.clearTimeout(timer)
    api.off("pointerDown", down).off("scroll", scroll).off("pointerUp", up)
  }
}

export function WorkCarousel({
  currentIndex,
  className,
  children,
}: {
  currentIndex: number
  className?: string
  children: (api: CarouselApi) => ReactNode
}) {
  const rootRef = useRef<HTMLDivElement>(null)
  const hasPlacedRef = useRef(false)
  const [api, setApi] = useState<CarouselApi>()
  useEdgeFades(api, rootRef)

  useEffect(() => {
    const root = rootRef.current
    if (!api || !root) return
    return flagDrags(api, root)
  }, [api])

  useEffect(() => {
    const isStill = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    if (!api) return
    // it opens on the current work and only slides to later ones
    api.scrollTo(Math.max(0, currentIndex), isStill || !hasPlacedRef.current)
    hasPlacedRef.current = true
  }, [api, currentIndex])

  return (
    <Carousel
      ref={rootRef}
      opts={OPTIONS}
      setApi={setApi}
      // a list of links, not a slideshow
      role={undefined}
      aria-roledescription={undefined}
      onKeyDownCapture={undefined}
      className={className}
      style={{ maskImage: EDGE_FADE_MASK }}
    >
      <CarouselContent role="list" className="relative ml-0 select-none">
        {children(api)}
      </CarouselContent>
    </Carousel>
  )
}
