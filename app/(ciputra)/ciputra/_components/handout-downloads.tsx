import type { ReactNode } from "react"

import {
  DOWNLOAD_CHEATSHEET_PATH,
  DOWNLOAD_SLIDES_FILE_PATH,
} from "@/lib/ciputra/handout"

import { Cheatsheet } from "./cheatsheet"
import { DownloadCard, DownloadLink } from "./download-card"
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
      description="The terms, structured prompting with the example prompts, and the inspiration sites, on A4."
    >
      <DownloadLink href={DOWNLOAD_CHEATSHEET_PATH}>
        Cheatsheet PDF
      </DownloadLink>
    </DownloadCard>
  )
}

export function HandoutDownloads({ summary }: { summary: ReactNode }) {
  return (
    <div className="flex flex-col gap-10">
      <Cheatsheet />
      <PromptGuide />
      <InspirationLinks />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <CheatsheetCard />
        <SlidesCard />
        {summary}
      </div>
    </div>
  )
}
