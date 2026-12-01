"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import { useTRPC } from "@/lib/trpc/client"

import { errorMessage } from "../../../_lib/errors"
import { NoteTextarea } from "./note-textarea"

type Props = {
  noteKey: string
  value: string
  label: string
  placeholder: string
  className?: string
}

export function NoteEditor({ noteKey, ...props }: Props) {
  const trpc = useTRPC()
  const queryClient = useQueryClient()
  const save = useMutation(
    trpc.ciputra.prep.saveNote.mutationOptions({
      onSuccess: () =>
        queryClient.invalidateQueries({
          queryKey: trpc.ciputra.prep.notes.queryKey(),
        }),
      onError: (error) => toast.error(errorMessage(error)),
    })
  )

  return (
    <NoteTextarea
      {...props}
      isSaving={save.isPending}
      onSave={(body) => save.mutate({ key: noteKey, body })}
    />
  )
}
