"use client"

import { useQuery } from "@tanstack/react-query"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"

import { Skeleton } from "@/components/ui/skeleton"
import { useTRPC } from "@/lib/trpc/client"

import { errorMessage } from "../../../../../../_lib/errors"
import { NoteDraft } from "./note-draft"

type Props = {
  noteId: string
}

export function NoteEditor({ noteId }: Props) {
  const trpc = useTRPC()
  const note = useQuery(trpc.ciputra.files.note.queryOptions({ id: noteId }))
  const me = useQuery(trpc.ciputra.session.me.queryOptions())

  const backHref = note.data?.folderId
    ? `/hackathon/files?folder=${note.data.folderId}`
    : "/hackathon/files"

  return (
    <div className="flex flex-col gap-4">
      <Link
        href={backHref}
        className="inline-flex items-center gap-1 self-start text-sm text-muted-foreground hover:text-foreground"
      >
        <ChevronLeft className="size-4" /> Back to files
      </Link>
      {note.isError && (
        <p
          role="alert"
          className="rounded-xl border border-dashed p-6 text-center text-sm"
        >
          {errorMessage(note.error)}
        </p>
      )}
      {(note.isPending || me.isPending) && !note.isError && (
        <NoteEditorSkeleton />
      )}
      {note.data && me.data && (
        <NoteDraft
          key={note.data.id}
          note={note.data}
          self={{ id: me.data.id, name: me.data.name, color: me.data.color }}
          members={new Map(me.data.teammates.map((mate) => [mate.id, mate]))}
        />
      )}
    </div>
  )
}

export function NoteEditorSkeleton() {
  return (
    <div className="flex flex-col gap-3" aria-busy>
      <Skeleton className="h-10 w-2/3" />
      <Skeleton className="h-[50dvh] w-full rounded-xl" />
    </div>
  )
}
