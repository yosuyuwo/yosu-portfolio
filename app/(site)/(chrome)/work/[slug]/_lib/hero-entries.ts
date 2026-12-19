// each work's case-study hero and its line, apart from the written studies so the home page doesn't load those.

import type { CaseStudyEntry } from "../_types/case-study"

export type HeroEntry = Omit<CaseStudyEntry, "study">

const HERO_ENTRIES: Partial<Record<string, HeroEntry>> = {
  elevate: {
    contribution:
      "Designed and built the landing page and booking app for Elevate Former",
    hero: { surface: "#141414", tone: "dark", visual: "elevate-schedule" },
  },
  abi: {
    contribution:
      "Designed and built the frontend of the site and its complaint portal",
    hero: { surface: "#f7f8fa", tone: "light", visual: "abi-gradient" },
  },
  terbit: {
    contribution:
      "Designed the brand and built the landing page and studios for Terbit",
    hero: { surface: "#4f8bca", tone: "dark", visual: "terbit-summit" },
  },
  morfolabs: {
    contribution:
      "Redesigned and built the company site, with a CMS the team can edit and motion throughout",
    hero: { surface: "#0d152f", tone: "dark", visual: "morfolabs-glitch" },
  },
  wilmots: {
    contribution:
      "Designed and built the hero, the playable how-to-play board and three more sections of an unofficial page for the game",
    hero: { surface: "#0b0b0b", tone: "dark", visual: "wilmots-floor" },
  },
  gaiana: {
    contribution:
      "Designed and built the storefront and back-office for a dress rental business, from catalogue to checkout to operations",
    hero: { surface: "#f6f2ee", tone: "light", visual: "gaiana-runway" },
  },
  rallyr: {
    contribution:
      "Planned the front end, owned the UI/UX and built the member app of a quest platform for web3 communities, through Morfolabs",
    hero: { surface: "#052e16", tone: "dark", visual: "rallyr-mission" },
  },
}

export function heroEntryFor(slug: string): HeroEntry {
  const entry = HERO_ENTRIES[slug]
  if (!entry) throw new Error(`No case study for work "${slug}"`)
  return entry
}
