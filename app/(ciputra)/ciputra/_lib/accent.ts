import type { Accent, SlideTone } from "@/lib/ciputra/deck"

export const ACCENT_COLOR: Record<Accent, string> = {
  blue: "oklch(0.5 0.15 252)",
  violet: "oklch(0.48 0.16 300)",
  amber: "oklch(0.56 0.13 62)",
  rose: "oklch(0.52 0.18 15)",
}

const QUIZ_TILE_ORDER: readonly Accent[] = ["blue", "violet", "amber", "rose"]

export function toneAccent(tone: SlideTone | undefined): Accent | null {
  return QUIZ_TILE_ORDER.find((accent) => accent === tone) ?? null
}

// a tile never takes the colour of the slide it sits on
export function quizTileColor(
  index: number,
  slideAccent: Accent | null = null
): string {
  const order = QUIZ_TILE_ORDER.filter((accent) => accent !== slideAccent)
  return ACCENT_COLOR[order[index % order.length]]
}

export function quizLetter(index: number): string {
  return String.fromCharCode(65 + index)
}
