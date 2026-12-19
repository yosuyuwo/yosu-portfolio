import { useEffect } from "react"

import { useTuck } from "../../_components/work-island/_hooks/use-tuck"

const EDGE_PX = 24

function isAtEdge(): boolean {
  const { scrollHeight } = document.documentElement
  const left = scrollHeight - window.innerHeight - window.scrollY
  return window.scrollY <= EDGE_PX || left <= EDGE_PX
}

// a screen's worth of scrolling one way tucks the island; either end of the page shows it
export function useScrollDock(): { isMinimized: boolean; restore: () => void } {
  const { isMinimized, restore, travel } = useTuck()

  useEffect(() => {
    let lastY = window.scrollY
    const handleScroll = () => {
      const moved = window.scrollY - lastY
      lastY = window.scrollY
      if (isAtEdge()) restore()
      else travel(moved, window.innerHeight)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [restore, travel])

  return { isMinimized, restore }
}
