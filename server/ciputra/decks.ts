import "server-only"

import type { CiputraSite } from "@/lib/ciputra/host"
import type { Slide } from "@/lib/ciputra/deck"

import { SLIDES } from "./slides"
import { UC_SLIDES } from "./slides-uc"

const DECKS: Record<CiputraSite, readonly Slide[]> = {
  ciputra: SLIDES,
  uc: UC_SLIDES,
}

export function getSlides(site: CiputraSite): readonly Slide[] {
  return DECKS[site]
}
