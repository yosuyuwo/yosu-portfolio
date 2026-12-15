"use client"

// PROTOTYPE: case-study work page for works in case-studies.ts: schedule hero, then a blog-style article with a sticky section nav.

import { CONTENT_COLUMN } from "@/app/_lib/page-grid"
import type { WorkItem } from "@/app/_lib/work-item"
import { cn } from "@/lib/utils"

import { AskSuggestions } from "./ask-suggestions"
import {
  AudienceBlock,
  DecisionsBlock,
  OutcomeBlock,
  OverviewBlock,
  ProblemBlock,
  ResearchBlock,
} from "./case-study-blocks"
import { CaseStudyHero } from "./case-study-hero"
import { CaseStudyAside } from "./case-study-aside"
import { sectionsFor, type CaseStudyEntry } from "./case-study-types"

export function CaseStudyPrototype({
  work,
  entry,
  next,
}: {
  work: WorkItem
  entry: CaseStudyEntry
  next: WorkItem
}) {
  const { study } = entry

  return (
    <>
      <CaseStudyHero work={work} entry={entry} />

      <div
        className={cn(
          CONTENT_COLUMN,
          "grid gap-x-10 pt-24 pb-40 md:pt-40 md:pb-56 lg:grid-cols-12"
        )}
      >
        <article className="flex min-w-0 flex-col gap-32 md:gap-48 lg:col-span-8">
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
        </article>
        <aside className="max-lg:hidden lg:col-span-3 lg:col-start-10">
          <CaseStudyAside items={sectionsFor(study)} next={next} />
        </aside>
      </div>
    </>
  )
}
