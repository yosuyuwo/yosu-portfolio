import { AI_GUIDES } from "./ai-guides"

export type HandoutSection = { id: string; label: string }

export const HANDOUT_SECTIONS: readonly HandoutSection[] = [
  { id: "downloads", label: "Downloads" },
  { id: "cheatsheet", label: "Cheatsheet" },
  { id: "prompting", label: "Prompting" },
  ...AI_GUIDES.map((guide) => ({ id: guide.id, label: guide.title })),
  { id: "inspiration", label: "Inspiration" },
]

export const HANDOUT_SECTION_SCROLL =
  "scroll-mt-[calc(var(--student-header,0px)+4rem)] lg:scroll-mt-[calc(var(--student-header,0px)+1.5rem)]"
