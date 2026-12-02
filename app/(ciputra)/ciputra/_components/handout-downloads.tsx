import type { ReactNode } from "react"

import { DOWNLOAD_SLIDES_FILE_PATH } from "@/lib/ciputra/handout"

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

export function HandoutDownloads({ summary }: { summary: ReactNode }) {
  return (
    <div className="flex flex-col gap-10">
      <Cheatsheet />
      <PromptGuide />
      <InspirationLinks />
      <div className="grid gap-4 md:grid-cols-2">
        <SlidesCard />
        {summary}
      </div>
    </div>
  )
}
