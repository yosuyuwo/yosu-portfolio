// PROTOTYPE: case-study layout question (docs/career/_tickets/10-case-study-layout.md). Throwaway, wipe on fold-in.

export type CaseStudyFigure = { src: string; alt: string; caption: string }

export type CaseStudyStep = { title: string; detail: string }

export type CaseStudyDecision = {
  id: string
  navLabel: string
  heading: string
  body: string[]
  figure?: CaseStudyFigure
  steps?: CaseStudyStep[]
}

export type CaseStudyFact = { label: string; value: string }

export type CaseStudy = {
  subtitle: string
  overview: { lead: string; body: string[]; facts: CaseStudyFact[] }
  problem: string[]
  audience: { body: string[]; flow: string[]; flowCaption: string }
  research?: {
    intro: string
    findings: { seen: string; changed: string }[]
    insight: string
  }
  decisions: CaseStudyDecision[]
  outcome: { numbers: CaseStudyFact[]; body: string[] }
  questions: string[]
}

export type HeroVisual =
  | "elevate-schedule"
  | "abi-gradient"
  | "terbit-summit"
  | "morfolabs-glitch"
  | "wilmots-floor"
  | "gaiana-runway"

export type HeroTheme = {
  surface: string
  tone: "dark" | "light"
  visual: HeroVisual
}

// without a study, the page shows the hero over the work's existing sections
export type CaseStudyEntry = {
  hero: HeroTheme
  contribution: string
  study?: CaseStudy
}

export type NavItem = { id: string; label: string; children?: NavItem[] }

export function sectionsFor(study: CaseStudy): NavItem[] {
  return [
    { id: "overview", label: "Overview" },
    { id: "problem", label: "The problem" },
    { id: "audience", label: "Who it's for" },
    ...(study.research ? [{ id: "research", label: "Research" }] : []),
    {
      id: "decisions",
      label: "Decisions",
      children: study.decisions.map((d) => ({ id: d.id, label: d.navLabel })),
    },
    { id: "outcome", label: "Outcome" },
  ]
}
