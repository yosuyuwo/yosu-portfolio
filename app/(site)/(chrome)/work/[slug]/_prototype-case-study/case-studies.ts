// PROTOTYPE: which works use the case-study page, and how each hero looks.

import { ABI_CASE_STUDY } from "./abi-case-study"
import type { CaseStudyEntry } from "./case-study-types"
import { ELEVATE_CASE_STUDY } from "./elevate-case-study"
import { GAIANA_CASE_STUDY } from "./gaiana-case-study"
import { WILMOTS_CASE_STUDY } from "./wilmots-case-study"

export const CASE_STUDIES: Partial<Record<string, CaseStudyEntry>> = {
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
}
