import Link from "next/link"

import type { WorkItem } from "@/app/_lib/work-item"

import { HeroFrame } from "../../(chrome)/work/[slug]/_components/case-study-hero/_components/hero-frame"
import { PlainHeroLine } from "../../(chrome)/work/[slug]/_components/case-study-hero/_components/hero-line"
import type { HeroEntry } from "../../(chrome)/work/[slug]/_lib/hero-entries"

// keeps the work's name, line and link in the page's HTML until its hero mounts
export function HeroPlaceholder({
  work,
  entry,
}: {
  work: WorkItem
  entry: HeroEntry
}) {
  return (
    <HeroFrame
      theme={entry.hero}
      mode="section"
      foot={<PlainHeroLine contribution={entry.contribution} />}
    >
      <h2 className="sr-only">
        <Link href={`/work/${work.slug}`} prefetch={false}>
          {work.title}
        </Link>
      </h2>
    </HeroFrame>
  )
}
