import { useEffect, useState } from "react"

import { ISLAND_MIDDLE_PX } from "../_lib/island-middle"

function slugUnderIsland(): string | null {
  const heroes = document.querySelectorAll<HTMLElement>("[data-hero-of]")
  for (const hero of heroes) {
    const { top, bottom } = hero.getBoundingClientRect()
    if (top <= ISLAND_MIDDLE_PX && bottom > ISLAND_MIDDLE_PX)
      return hero.dataset.heroOf ?? null
  }
  return null
}

// which work's hero the island is floating over; null once it is over the page itself
export function useHeroUnderIsland(currentSlug: string): string | null {
  const [under, setUnder] = useState<{ page: string; slug: string | null }>({
    page: currentSlug,
    slug: currentSlug,
  })

  useEffect(() => {
    let frame = 0
    const measure = () => {
      frame = 0
      const slug = slugUnderIsland()
      // a new object on every scrolled frame would re-render the island each frame
      setUnder((prev) =>
        prev.page === currentSlug && prev.slug === slug
          ? prev
          : { page: currentSlug, slug }
      )
    }
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }
    queue()
    window.addEventListener("scroll", queue, { passive: true })
    window.addEventListener("resize", queue)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", queue)
      window.removeEventListener("resize", queue)
    }
  }, [currentSlug])

  // a page just arrived at opens on its own hero, before anything is measured
  return under.page === currentSlug ? under.slug : currentSlug
}
