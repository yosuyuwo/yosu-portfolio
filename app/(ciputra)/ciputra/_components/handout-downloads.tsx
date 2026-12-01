import type { ReactNode } from "react"

import {
  cheatsheetPath,
  DOWNLOAD_SLIDES_FILE_PATH,
} from "@/lib/ciputra/handout"

import { DownloadCard, DownloadLink } from "./download-card"

export function HandoutDownloads({ summary }: { summary: ReactNode }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <DownloadCard
        title="Presentation"
        description="Every slide from today, with the quiz answers. Hackathon slides left out."
      >
        <DownloadLink href={DOWNLOAD_SLIDES_FILE_PATH}>Slides PDF</DownloadLink>
      </DownloadCard>
      <DownloadCard
        title="4D Framework cheatsheet"
        description="Delegation, Description, Discernment and Diligence on one page, plus the prompt formula."
      >
        <DownloadLink href={cheatsheetPath("id")}>Bahasa</DownloadLink>
        <DownloadLink href={cheatsheetPath("en")} variant="outline">
          English
        </DownloadLink>
      </DownloadCard>
      {summary}
    </div>
  )
}
