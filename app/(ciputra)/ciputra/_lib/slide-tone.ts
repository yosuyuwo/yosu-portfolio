import type { SlideTone } from "@/lib/ciputra/deck"

export const SLIDE_TONE_CLASS: Record<SlideTone, string> = {
  paper: "",
  ink: "dark",
  brand: "slide-brand",
  hire: "slide-hire",
  blue: "slide-blue",
  violet: "slide-violet",
  amber: "slide-amber",
  rose: "slide-rose",
}

export function hasSolidTone(tone: SlideTone | undefined): boolean {
  return tone !== undefined && tone !== "paper"
}
