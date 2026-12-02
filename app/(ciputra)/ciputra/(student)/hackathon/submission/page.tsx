import type { Metadata } from "next"

import { requireViewer } from "../_lib/require-viewer"
import { SubmissionDesk } from "./_components/submission-desk"

export const metadata: Metadata = { title: "Submission" }

export default async function SubmissionPage() {
  await requireViewer("student")
  return <SubmissionDesk />
}
