"use client"

import { useRef, useState } from "react"
import type { ReactNode } from "react"

import { Carousel, type CarouselApi } from "@/components/ui/carousel"

import { EDGE_FADE_MASK, useEdgeFades } from "../../../_lib/edge-fades"

// goes on the row itself: below lg it runs to the screen's edges, with its ends lined up with the column
export const DRAG_ROW_INSET =
  "ml-0 select-none max-lg:pl-4 max-lg:*:last:mr-4 md:max-lg:pl-8 md:max-lg:*:last:mr-8"

// a row to drag sideways whenever it is wider than its space
export function DragRow({
  align = "start",
  onApi,
  children,
}: {
  align?: "start" | "center"
  onApi: (api: CarouselApi) => void
  children: ReactNode
}) {
  const rootRef = useRef<HTMLDivElement>(null)
  const [api, setApi] = useState<CarouselApi>()
  const [opts] = useState(() => ({
    align,
    dragFree: true,
    // one stop per item, so an item's index is also its stop
    containScroll: "keepSnaps" as const,
  }))
  useEdgeFades(api, rootRef)

  function handleApi(next: CarouselApi) {
    setApi(next)
    onApi(next)
  }

  return (
    <Carousel
      ref={rootRef}
      opts={opts}
      setApi={handleApi}
      // the tabs inside have their own roles and arrow keys
      role={undefined}
      aria-roledescription={undefined}
      onKeyDownCapture={undefined}
      className="min-w-0 max-lg:-mx-4 md:max-lg:-mx-8"
      style={{ maskImage: EDGE_FADE_MASK }}
    >
      {children}
    </Carousel>
  )
}
