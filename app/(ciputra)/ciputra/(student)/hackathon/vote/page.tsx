import type { Metadata } from "next"

import { PitchVote } from "./_components/pitch-vote"

export const metadata: Metadata = { title: "Vote" }

export default function VotePage() {
  return <PitchVote />
}
