import type { Metadata } from "next"

import { requireViewer } from "../_lib/require-viewer"
import { PageDesk } from "./_components/page-desk"

export const metadata: Metadata = { title: "Submit" }

export default async function SubmissionPage() {
  await requireViewer("student")
  return <PageDesk />
}
