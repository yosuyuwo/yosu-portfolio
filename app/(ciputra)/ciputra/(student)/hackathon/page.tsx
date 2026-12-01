import type { Metadata } from "next"

import { HackathonBrief } from "./_components/hackathon-brief"

export const metadata: Metadata = { title: "Hackathon" }

export default function HackathonPage() {
  return <HackathonBrief />
}
