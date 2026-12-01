"use client"

import { useQuery } from "@tanstack/react-query"

import { Skeleton } from "@/components/ui/skeleton"
import type { Slide } from "@/lib/ciputra/deck"
import { slideNoteKey, speakerNotes } from "@/lib/ciputra/notes"
import { useTRPC } from "@/lib/trpc/client"

import { NoteEditor } from "./note-editor"

export function SlideNotes({ slide }: { slide: Slide }) {
  const trpc = useTRPC()
  const notes = useQuery(trpc.ciputra.prep.notes.queryOptions())

  if (!notes.data) {
    return <Skeleton className="h-40 rounded-2xl" aria-busy />
  }

  const speakerKey = slideNoteKey(slide.id)
  return (
    <aside className="flex flex-col gap-2 rounded-2xl bg-brand/10 p-5">
      <h2 className="text-sm font-semibold">Speaker notes</h2>
      <NoteEditor
        key={speakerKey}
        noteKey={speakerKey}
        value={speakerNotes(slide, notes.data)}
        label="Speaker notes"
        placeholder="Apa yang mau kamu sampaikan di slide ini"
      />
    </aside>
  )
}
