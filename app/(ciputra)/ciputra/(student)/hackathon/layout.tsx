import type { ReactNode } from "react"

import { HackathonTabs } from "./_components/hackathon-tabs"

export default function HackathonLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <HackathonTabs />
      {children}
    </>
  )
}
