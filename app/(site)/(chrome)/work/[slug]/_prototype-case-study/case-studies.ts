// PROTOTYPE: which works use the case-study page, and how each hero looks.

import { ABI_CASE_STUDY } from "./abi-case-study"
import type { CaseStudyEntry } from "./case-study-types"
import { ELEVATE_CASE_STUDY } from "./elevate-case-study"

export const CASE_STUDIES: Partial<Record<string, CaseStudyEntry>> = {
  elevate: {
    study: ELEVATE_CASE_STUDY,
    hero: { surface: "#141414", tone: "dark", visual: "elevate-schedule" },
  },
  abi: {
    study: ABI_CASE_STUDY,
    hero: { surface: "#f7f8fa", tone: "light", visual: "abi-gradient" },
  },
}
