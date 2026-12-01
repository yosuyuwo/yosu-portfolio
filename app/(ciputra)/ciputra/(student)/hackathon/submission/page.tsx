import type { Metadata } from "next"

import { SubmissionDesk } from "./_components/submission-desk"

export const metadata: Metadata = { title: "Submission" }

export default function SubmissionPage() {
  return <SubmissionDesk />
}
