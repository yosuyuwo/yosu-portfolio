// fades a carousel's side only while something is hidden past it; the mask goes on the carousel's root.

import { useEffect, type RefObject } from "react"

import type { CarouselApi } from "@/components/ui/carousel"

const FADE_PX = 28

export const EDGE_FADE_MASK =
  "linear-gradient(to right, transparent, #000 var(--fade-start, 0px), #000 calc(100% - var(--fade-end, 0px)), transparent)"

const toFade = (hidden: number) => `${Math.min(FADE_PX, Math.max(0, hidden))}px`

export function useEdgeFades(
  api: CarouselApi,
  rootRef: RefObject<HTMLElement | null>
) {
  useEffect(() => {
    const root = rootRef.current
    if (!api || !root) return
    const update = () => {
      const viewport = api.rootNode().getBoundingClientRect()
      const row = api.containerNode()
      const hiddenStart = viewport.left - row.getBoundingClientRect().left
      const hiddenEnd = row.scrollWidth - viewport.width - hiddenStart
      root.style.setProperty("--fade-start", toFade(hiddenStart))
      root.style.setProperty("--fade-end", toFade(hiddenEnd))
    }
    update()
    api.on("scroll", update).on("reInit", update).on("resize", update)
    return () => {
      api.off("scroll", update).off("reInit", update).off("resize", update)
    }
  }, [api, rootRef])
}
