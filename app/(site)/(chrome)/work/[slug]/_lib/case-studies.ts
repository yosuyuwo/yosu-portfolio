// each work's hero entry with its written study, where there is one.

import type { CaseStudy, CaseStudyEntry } from "../_types/case-study"
import { ABI_CASE_STUDY } from "./case-study-copy/abi"
import { ELEVATE_CASE_STUDY } from "./case-study-copy/elevate"
import { GAIANA_CASE_STUDY } from "./case-study-copy/gaiana"
import { RALLYR_CASE_STUDY } from "./case-study-copy/rallyr"
import { WILMOTS_CASE_STUDY } from "./case-study-copy/wilmots"
import { heroEntryFor } from "./hero-entries"

const STUDIES: Partial<Record<string, CaseStudy>> = {
  elevate: ELEVATE_CASE_STUDY,
  abi: ABI_CASE_STUDY,
  wilmots: WILMOTS_CASE_STUDY,
  gaiana: GAIANA_CASE_STUDY,
  rallyr: RALLYR_CASE_STUDY,
}

export function caseStudyFor(slug: string): CaseStudyEntry {
  return { ...heroEntryFor(slug), study: STUDIES[slug] }
}
