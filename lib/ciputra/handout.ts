import type { Slide } from "./deck"

export const HACKATHON_SLIDE_IDS: readonly string[] = [
  "part-hackathon",
  "hackathon",
  "scoring",
  "prize",
]

export const CHEATSHEET_LANGS = ["en", "id"] as const

export type CheatsheetLang = (typeof CHEATSHEET_LANGS)[number]

export const HANDOUT_PATH = "/handout"
export const DOWNLOAD_SLIDES_FILE_PATH = "/download/slides/pdf"
export const RENDER_SLIDES_PATH = "/download/slides/render"
export const SLIDES_PDF_NAME = "AI-Fluency-Slides.pdf"
export const SLIDES_PDF_KEY = `ciputra/${SLIDES_PDF_NAME}`
export const DOWNLOAD_SUMMARY_PATH = "/download/summary"

export function handoutSlides(slides: readonly Slide[]): readonly Slide[] {
  return slides.filter((slide) => !HACKATHON_SLIDE_IDS.includes(slide.id))
}

export function toCheatsheetLang(value: unknown): CheatsheetLang {
  return CHEATSHEET_LANGS.find((lang) => lang === value) ?? "id"
}

export function cheatsheetPath(lang: CheatsheetLang): string {
  return `/download/cheatsheet?lang=${lang}`
}

export function teamSummaryPath(teamId?: string): string {
  return teamId
    ? `${DOWNLOAD_SUMMARY_PATH}?team=${encodeURIComponent(teamId)}`
    : DOWNLOAD_SUMMARY_PATH
}
