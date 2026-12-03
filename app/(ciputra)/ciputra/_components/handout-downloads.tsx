import type { ReactNode } from "react"

import { AI_GUIDES } from "@/lib/ciputra/ai-guides"
import {
  DOWNLOAD_CHEATSHEET_PATH,
  DOWNLOAD_SLIDES_FILE_PATH,
} from "@/lib/ciputra/handout"
import { HANDOUT_SECTION_SCROLL } from "@/lib/ciputra/handout-sections"
import { cn } from "@/lib/utils"

import { AiGuideSection } from "./ai-guide-section"
import { Cheatsheet } from "./cheatsheet"
import { DownloadCard, DownloadLink } from "./download-card"
import { HandoutNav } from "./handout-nav"
import { InspirationLinks } from "./inspiration-links"
import { PromptGuide } from "./prompt-guide"

function SlidesCard() {
  return (
    <DownloadCard
      title="Presentation"
      description="Every slide from today, with the quiz answers. Hackathon slides left out."
    >
      <DownloadLink href={DOWNLOAD_SLIDES_FILE_PATH}>Slides PDF</DownloadLink>
    </DownloadCard>
  )
}

function CheatsheetCard() {
  return (
    <DownloadCard
      title="Cheatsheet"
      description="The terms, structured prompting with the example prompts, context windows, how to avoid AI slop, and the inspiration sites, on A4."
    >
      <DownloadLink href={DOWNLOAD_CHEATSHEET_PATH}>
        Cheatsheet PDF
      </DownloadLink>
    </DownloadCard>
  )
}

export function HandoutDownloads({ summary }: { summary: ReactNode }) {
  return (
    <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[minmax(0,1fr)_10rem] lg:gap-12">
      <HandoutNav className="lg:col-start-2 lg:row-start-1" />
      <div className="flex min-w-0 flex-col gap-10 lg:col-start-1 lg:row-start-1">
        <section
          id="downloads"
          aria-label="Downloads"
          className={cn(
            "grid gap-4 md:grid-cols-2 xl:grid-cols-3",
            HANDOUT_SECTION_SCROLL
          )}
        >
          <CheatsheetCard />
          <SlidesCard />
          {summary}
        </section>
        <Cheatsheet />
        <PromptGuide />
        {AI_GUIDES.map((guide) => (
          <AiGuideSection key={guide.id} guide={guide} />
        ))}
        <InspirationLinks />
      </div>
    </div>
  )
}
