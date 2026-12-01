"use client"

import { useMutation } from "@tanstack/react-query"
import { Trash2 } from "lucide-react"

import { Spinner } from "@/components/ui/spinner"
import { useTRPC } from "@/lib/trpc/client"

import { usePresenterRefresh } from "../_hooks/use-presenter-action"
import { IconAction } from "./icon-action"
import { NoteTextarea } from "./note-textarea"

const TIME_FORMAT = new Intl.DateTimeFormat("id-ID", {
  hour: "2-digit",
  minute: "2-digit",
})

type Props = { id: string; body: string; createdAt: string }

export function QuickNoteItem({ id, body, createdAt }: Props) {
  const trpc = useTRPC()
  const refresh = usePresenterRefresh()
  const update = useMutation(
    trpc.ciputra.prep.updateQuickNote.mutationOptions(refresh)
  )
  const remove = useMutation(
    trpc.ciputra.prep.deleteQuickNote.mutationOptions(refresh)
  )

  return (
    <div className="flex flex-col gap-1 py-3">
      <div className="flex items-center justify-between gap-2">
        <time
          dateTime={createdAt}
          className="text-xs text-muted-foreground tabular-nums"
        >
          {TIME_FORMAT.format(new Date(createdAt))}
        </time>
        <IconAction
          label="Delete note"
          disabled={remove.isPending}
          onClick={() => remove.mutate({ id })}
        >
          {remove.isPending ? <Spinner /> : <Trash2 />}
        </IconAction>
      </div>
      <NoteTextarea
        key={body}
        value={body}
        label="Note"
        placeholder="Clear it and click away to delete"
        isSaving={update.isPending || remove.isPending}
        onSave={(draft) => {
          const trimmed = draft.trim()
          if (trimmed) update.mutate({ id, body: trimmed })
          else remove.mutate({ id })
        }}
      />
    </div>
  )
}
