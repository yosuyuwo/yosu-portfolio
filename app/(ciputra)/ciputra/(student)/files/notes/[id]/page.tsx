import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { z } from "zod"

import { NoteEditor } from "./_components/note-editor"

export const metadata: Metadata = { title: "Note" }

type Props = {
  params: Promise<{ id: string }>
}

export default async function NotePage({ params }: Props) {
  const { id } = await params
  const parsed = z.uuid().safeParse(id)
  if (!parsed.success) notFound()
  return <NoteEditor noteId={parsed.data} />
}
