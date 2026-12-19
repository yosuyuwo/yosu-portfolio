import { useEffect } from "react"

import { glideTo } from "@/app/_lib/smooth-scroll"

import { whenCalm } from "../../_lib/when-calm"
import { isHomeArrival } from "../_lib/home-arrival"

// how far down the screen the article starts once the glide ends
const ARTICLE_AT = 0.65

// a hero may hold articles of its own, so only the one after the page header counts
const CASE_STUDY = "main > header + * article"

// coming from home the hero hasn't changed, so the page scrolls a little to show there is now more under it
export function useArrivalGlide(): void {
  useEffect(() => {
    if (!isHomeArrival()) return
    return whenCalm(() => {
      const article = document.querySelector(CASE_STUDY)
      if (!article || window.scrollY > 0) return
      const { top } = article.getBoundingClientRect()
      glideTo(Math.max(0, top - window.innerHeight * ARTICLE_AT))
    })
  }, [])
}
