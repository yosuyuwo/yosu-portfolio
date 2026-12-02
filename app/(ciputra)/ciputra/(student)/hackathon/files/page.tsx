import type { Metadata } from "next"
import { z } from "zod"

import { requireViewer } from "../_lib/require-viewer"
import { TeamFiles } from "./_components/team-files"

export const metadata: Metadata = { title: "Team files" }

type Props = {
  searchParams: Promise<{ folder?: string | string[] }>
}

export default async function FilesPage({ searchParams }: Props) {
  await requireViewer("student")
  const { folder } = await searchParams
  const parsed = z.uuid().safeParse(folder)
  return <TeamFiles folderId={parsed.success ? parsed.data : null} />
}
