import type { Slide } from "./deck"
import type { CiputraSite } from "./host"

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
const SLIDES_PDF_NAMES: Record<CiputraSite, string> = {
  ciputra: "AI-Fluency-Slides.pdf",
  uc: "Sebelum-Vibe-Coding-Slides.pdf",
}

export function slidesPdfName(site: CiputraSite): string {
  return SLIDES_PDF_NAMES[site]
}

export function slidesPdfKey(site: CiputraSite): string {
  return site === "ciputra"
    ? `ciputra/${slidesPdfName(site)}`
    : `ciputra/${site}/${slidesPdfName(site)}`
}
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
