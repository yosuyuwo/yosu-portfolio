import type { WorkItem } from "@/app/_lib/work-item"

import { previewPath } from "./preview-path"
import { workMeta } from "./work-meta"

export type IslandWork = {
  slug: string
  // a panel on the deck, or a page of its own
  href: string
  title: string
  shortTitle: string
  summary: string
  meta: string
  coverPath: string
  previewPath: string
  isDark: boolean
}

const SHORT_TITLES: Partial<Record<string, string>> = {
  wilmots: "Wilmot's",
  abi: "ABI",
  elevate: "Elevate",
}

// heroes that stay dark in either theme
const DARK_HEROES = new Set(["wilmots", "morfolabs", "rallyr", "elevate"])

// the preview has room for three lines
const SHORT_SUMMARIES: Partial<Record<string, string>> = {
  wilmots:
    "Unofficial landing page for the co-op board game, where visitors learn the rules by playing.",
  rallyr:
    "Quest platform for web3 communities, through Morfolabs. Shown as a replica under NDA.",
}

export function toIslandWork(work: WorkItem): IslandWork {
  return {
    slug: work.slug,
    href: `#${work.slug}`,
    title: work.title,
    shortTitle: SHORT_TITLES[work.slug] ?? work.title,
    summary: SHORT_SUMMARIES[work.slug] ?? work.summary,
    meta: workMeta(work),
    coverPath: work.coverPath,
    previewPath: previewPath(work.slug),
    isDark: DARK_HEROES.has(work.slug),
  }
}
