"use client"

// case-study work page for works in case-studies.ts: its hero, then a blog-style article with a sticky section nav.

import type { ReactNode } from "react"

import { CONTENT_COLUMN } from "@/app/_lib/page-grid"
import type { WorkItem } from "@/app/_lib/work-item"
import { cn } from "@/lib/utils"

import { WorkDetailSection } from "../work-detail-section"
import { assignSectionLayouts } from "../../_lib/section-layout"
import { AskSuggestions } from "./_components/ask-suggestions"
import {
  AudienceBlock,
  DecisionsBlock,
  OutcomeBlock,
  OverviewBlock,
  ProblemBlock,
  ResearchBlock,
} from "./_components/case-study-blocks"
import { CaseStudyHero } from "../case-study-hero"
import { CaseStudyAside } from "./_components/case-study-aside"
import {
  sectionsFor,
  type CaseStudyEntry,
  type NavItem,
} from "../../_types/case-study"

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

// a work without a written study still gets the aside: its own section headings become the nav
function workSectionNav(work: WorkItem): NavItem[] {
  const used = new Set<string>()
  return work.sections.map((section, i) => {
    const base = slugify(section.heading) || `section-${i + 1}`
    const id = used.has(base) ? `${base}-${i + 1}` : base
    used.add(id)
    return { id, label: section.heading }
  })
}

function WithAside({
  items,
  next,
  className,
  children,
}: {
  items: readonly NavItem[]
  next: WorkItem
  className: string
  children: ReactNode
}) {
  return (
    <div
      className={cn(
        CONTENT_COLUMN,
        "grid gap-x-10 pt-24 pb-40 md:pt-40 md:pb-56 lg:grid-cols-12"
      )}
    >
      <article className={cn("flex min-w-0 flex-col lg:col-span-8", className)}>
        {children}
      </article>
      <aside className="max-lg:hidden lg:col-span-3 lg:col-start-10">
        <CaseStudyAside items={items} next={next} />
      </aside>
    </div>
  )
}

export function CaseStudy({
  work,
  entry,
  next,
}: {
  work: WorkItem
  entry: CaseStudyEntry
  next: WorkItem
}) {
  const { study } = entry

  if (!study) {
    const items = workSectionNav(work)
    const layouts = assignSectionLayouts(work.sections)
    return (
      <>
        <CaseStudyHero work={work} entry={entry} next={next} />
        <WithAside items={items} next={next} className="gap-28 md:gap-44">
          {work.sections.map((section, i) => (
            <div key={items[i].id} id={items[i].id} className="scroll-mt-24">
              <WorkDetailSection section={section} layout={layouts[i]} />
            </div>
          ))}
        </WithAside>
      </>
    )
  }

  return (
    <>
      <CaseStudyHero work={work} entry={entry} next={next} />
      <WithAside
        items={sectionsFor(study)}
        next={next}
        className="gap-32 md:gap-48"
      >
        <OverviewBlock study={study} />
        <ProblemBlock study={study} />
        <AudienceBlock study={study} />
        <ResearchBlock study={study} />
        <DecisionsBlock
          study={study}
          after={
            <AskSuggestions
              heading="Ask me about these decisions"
              questions={study.questions}
              className="mt-16"
            />
          }
        />
        <OutcomeBlock study={study} />
      </WithAside>
    </>
  )
}
