import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { WORK_ITEMS } from "@/app/_lib/works"

import { CaseStudyArticle } from "../../../(chrome)/work/[slug]/_components/case-study"
import { NextCaseStudy } from "../../../(chrome)/work/[slug]/_components/next-case-study"
import { caseStudyFor } from "../../../(chrome)/work/[slug]/_lib/case-studies"
import { DetailStrip } from "../_components/detail-strip"
import { v2WorkPath } from "../_lib/paths"
import { DetailHero } from "./_components/detail-hero"

export function generateStaticParams() {
  return WORK_ITEMS.map((work) => ({ slug: work.slug }))
}

export async function generateMetadata(
  props: PageProps<"/v2/work/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params
  const work = WORK_ITEMS.find((w) => w.slug === slug)
  if (!work) return {}
  return {
    title: work.title,
    description: work.summary,
    // the same story as the current page, which stays the one search engines list
    alternates: { canonical: `/work/${work.slug}` },
  }
}

export default async function V2WorkPage(props: PageProps<"/v2/work/[slug]">) {
  const { slug } = await props.params
  const index = WORK_ITEMS.findIndex((work) => work.slug === slug)
  if (index === -1) notFound()

  const work = WORK_ITEMS[index]
  const next = WORK_ITEMS[(index + 1) % WORK_ITEMS.length]
  const nextHref = v2WorkPath(next.slug)

  return (
    <main key={slug}>
      <DetailHero work={work} next={next} />
      <CaseStudyArticle
        work={work}
        study={caseStudyFor(slug).study}
        next={next}
        nextHref={nextHref}
        isUnderIsland
      />
      <div
        data-hero-of={next.slug}
        // as tall as the page's own hero, which takes its place after a click
        className="relative [&_[data-hero-block]]:h-[calc(100dvh-4.5rem)] [&>section]:min-h-0"
      >
        <NextCaseStudy
          work={next}
          entry={caseStudyFor(next.slug)}
          href={nextHref}
        />
        {/* covers the footer under the next hero once it is clicked, where the next page has this bar */}
        <div
          inert
          data-handoff-show
          className="invisible absolute inset-x-0 top-full z-10 bg-background opacity-0"
        >
          <DetailStrip work={next} />
        </div>
      </div>
    </main>
  )
}
