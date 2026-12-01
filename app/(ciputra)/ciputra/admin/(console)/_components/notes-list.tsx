"use client"

import { useQuery } from "@tanstack/react-query"

import { Skeleton } from "@/components/ui/skeleton"
import { useTRPC } from "@/lib/trpc/client"

import { errorMessage } from "../../../_lib/errors"
import { QuickNoteComposer } from "./quick-note-composer"
import { QuickNoteItem } from "./quick-note-item"

export function NotesList() {
  const trpc = useTRPC()
  const quickNotes = useQuery(trpc.ciputra.prep.quickNotes.queryOptions())

  if (quickNotes.error) {
    return (
      <p role="alert" className="px-4 text-sm">
        {errorMessage(quickNotes.error)}
      </p>
    )
  }
  if (!quickNotes.data) {
    return (
      <div className="flex flex-col gap-3 px-4" aria-busy>
        <Skeleton className="h-28 rounded-lg" />
        <Skeleton className="h-20 rounded-lg" />
        <Skeleton className="h-20 rounded-lg" />
      </div>
    )
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="border-b px-4 pb-4">
        <QuickNoteComposer />
      </div>

      <div className="flex flex-1 flex-col overflow-y-auto px-4 py-2">
        <section className="flex flex-col">
          <h3 className="sr-only">Your notes</h3>
          {quickNotes.data.length === 0 ? (
            <p className="py-2 text-sm text-muted-foreground">
              Nothing yet. Anything you write above lands here.
            </p>
          ) : (
            <ul className="flex flex-col divide-y">
              {quickNotes.data.map((note) => (
                <li key={note.id}>
                  <QuickNoteItem
                    id={note.id}
                    body={note.body}
                    createdAt={note.created_at}
                  />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  )
}
