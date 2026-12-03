import type { Slide } from "./deck"

export const HACKATHON_SLIDE_IDS: readonly string[] = [
  "part-hackathon",
  "hackathon",
  "scoring",
  "prize",
]

export const HANDOUT_PATH = "/handout"
export const DOWNLOAD_SLIDES_FILE_PATH = "/download/slides/pdf"
export const RENDER_SLIDES_PATH = "/download/slides/render"
export const SLIDES_PDF_NAME = "Landing-Page-dengan-AI-Slides.pdf"
export const SLIDES_PDF_KEY = `ciputra/uc/${SLIDES_PDF_NAME}`
export const DOWNLOAD_SUMMARY_PATH = "/download/summary"
export const DOWNLOAD_CHEATSHEET_PATH = "/download/cheatsheet"

export function handoutSlides(slides: readonly Slide[]): readonly Slide[] {
  return slides.filter((slide) => !HACKATHON_SLIDE_IDS.includes(slide.id))
}

export function teamSummaryPath(teamId?: string): string {
  return teamId
    ? `${DOWNLOAD_SUMMARY_PATH}?team=${encodeURIComponent(teamId)}`
    : DOWNLOAD_SUMMARY_PATH
}
