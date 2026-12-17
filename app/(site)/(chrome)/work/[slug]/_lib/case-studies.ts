// each work's case-study hero, its line, and its written study where there is one.

import type { CaseStudyEntry } from "../_types/case-study"
import { ABI_CASE_STUDY } from "./case-study-copy/abi"
import { ELEVATE_CASE_STUDY } from "./case-study-copy/elevate"
import { GAIANA_CASE_STUDY } from "./case-study-copy/gaiana"
import { RALLYR_CASE_STUDY } from "./case-study-copy/rallyr"
import { WILMOTS_CASE_STUDY } from "./case-study-copy/wilmots"

const CASE_STUDIES: Partial<Record<string, CaseStudyEntry>> = {
  elevate: {
    study: ELEVATE_CASE_STUDY,
    contribution:
      "Designed and built the landing page and booking app for Elevate Former",
    hero: { surface: "#141414", tone: "dark", visual: "elevate-schedule" },
  },
  abi: {
    study: ABI_CASE_STUDY,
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
    study: WILMOTS_CASE_STUDY,
    contribution:
      "Designed and built the hero, the playable how-to-play board and three more sections of an unofficial page for the game",
    hero: { surface: "#0b0b0b", tone: "dark", visual: "wilmots-floor" },
  },
  gaiana: {
    study: GAIANA_CASE_STUDY,
    contribution:
      "Designed and built the storefront and back-office for a dress rental business, from catalogue to checkout to operations",
    hero: { surface: "#f6f2ee", tone: "light", visual: "gaiana-runway" },
  },
  rallyr: {
    study: RALLYR_CASE_STUDY,
    contribution:
      "Planned the front end, owned the UI/UX and built the member app of a quest platform for web3 communities, through Morfolabs",
    hero: { surface: "#052e16", tone: "dark", visual: "rallyr-mission" },
  },
}

export function caseStudyFor(slug: string): CaseStudyEntry {
  const entry = CASE_STUDIES[slug]
  if (!entry) throw new Error(`No case study for work "${slug}"`)
  return entry
}
