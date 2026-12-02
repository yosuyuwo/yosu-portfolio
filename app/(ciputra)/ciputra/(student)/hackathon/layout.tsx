import type { ReactNode } from "react"

import { getAppViewer } from "@/server/ciputra/viewer"

import { HackathonTabs } from "./_components/hackathon-tabs"

export default async function HackathonLayout({
  children,
}: {
  children: ReactNode
}) {
  const viewer = await getAppViewer()
  return (
    <>
      <HackathonTabs isJudge={viewer?.kind === "judge"} />
      {children}
    </>
  )
}
