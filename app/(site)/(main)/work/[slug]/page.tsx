import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { WORK_ITEMS } from "@/app/_lib/works"
import { JsonLd } from "@/lib/seo/json-ld"
import { workSchema } from "@/lib/seo/schemas"
import { SITE_NAME } from "@/lib/site-content"

import { NOT_FOUND_METADATA } from "../../../_lib/not-found-metadata"
import { DetailStrip } from "../_components/detail-strip"
import { workPath } from "../_lib/paths"
import { CaseStudyArticle } from "./_components/case-study"
import { DetailHero } from "./_components/detail-hero"
import { NextCaseStudy } from "./_components/next-case-study"
import { caseStudyFor } from "./_lib/case-studies"

export function generateStaticParams() {
  return WORK_ITEMS.map((work) => ({ slug: work.slug }))
}

export async function generateMetadata(
  props: PageProps<"/work/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params
  const work = WORK_ITEMS.find((w) => w.slug === slug)
  if (!work) return NOT_FOUND_METADATA
  return {
    title: work.title,
    description: work.summary,
    alternates: { canonical: workPath(work.slug) },
    openGraph: {
      type: "article",
      url: workPath(work.slug),
      title: `${work.title} · ${SITE_NAME}`,
      description: work.summary,
      publishedTime: work.publishedAt,
      authors: [SITE_NAME],
    },
  }
}

export default async function WorkPage(props: PageProps<"/work/[slug]">) {
  const { slug } = await props.params
  const index = WORK_ITEMS.findIndex((work) => work.slug === slug)
  if (index === -1) notFound()

  const work = WORK_ITEMS[index]
  const next = WORK_ITEMS[(index + 1) % WORK_ITEMS.length]
  const nextHref = workPath(next.slug)

  return (
    <main key={slug}>
      <JsonLd data={workSchema(work)} />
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
