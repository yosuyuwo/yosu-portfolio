import type { Metadata } from "next"

import { requireViewer } from "../_lib/require-viewer"
import { PitchVote } from "./_components/pitch-vote"

export const metadata: Metadata = { title: "Vote" }

export default async function VotePage() {
  await requireViewer("judge")
  return <PitchVote />
}
