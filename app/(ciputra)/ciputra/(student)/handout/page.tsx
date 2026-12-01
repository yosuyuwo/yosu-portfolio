import type { Metadata } from "next"

import { teamSummaryPath } from "@/lib/ciputra/handout"

import { DownloadCard, DownloadLink } from "../../_components/download-card"
import { HandoutDownloads } from "../../_components/handout-downloads"
import { PageHeader } from "../../_components/page-header"

export const metadata: Metadata = { title: "Handout" }

export default function HandoutPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Handout"
        description="Save these as PDFs to keep. Class data is deleted after the session, so download your team's summary before you go."
      />
      <HandoutDownloads
        summary={
          <DownloadCard
            title="Your hackathon summary"
            description="Your team's brand, positioning, pitch, chat links and notes."
          >
            <DownloadLink href={teamSummaryPath()}>Summary PDF</DownloadLink>
          </DownloadCard>
        }
      />
    </div>
  )
}
