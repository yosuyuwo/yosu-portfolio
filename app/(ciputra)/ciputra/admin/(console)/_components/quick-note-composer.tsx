"use client"

import { useMutation } from "@tanstack/react-query"
import { Plus } from "lucide-react"
import { useState } from "react"

import { Textarea } from "@/components/ui/textarea"
import { PRESENTER_NOTE_MAX } from "@/lib/ciputra/schemas"
import { useTRPC } from "@/lib/trpc/client"

import { PendingButton } from "../../../_components/pending-button"
import { PendingFieldset } from "../../../_components/pending-fieldset"
import { usePresenterRefresh } from "../_hooks/use-presenter-action"

export function QuickNoteComposer() {
  const trpc = useTRPC()
  const refresh = usePresenterRefresh()
  const [body, setBody] = useState("")
  const create = useMutation(
    trpc.ciputra.prep.createQuickNote.mutationOptions({
      ...refresh,
      onSuccess: () => {
        setBody("")
        void refresh.onSuccess()
      },
    })
  )
  const trimmed = body.trim()
  const submit = () => {
    if (trimmed && !create.isPending) create.mutate({ body: trimmed })
  }

  return (
    <form
      className="flex flex-col gap-2"
      onSubmit={(event) => {
        event.preventDefault()
        submit()
      }}
    >
      <PendingFieldset isPending={create.isPending}>
        <Textarea
          aria-label="New note"
          value={body}
          maxLength={PRESENTER_NOTE_MAX}
          placeholder="Tulis apa aja, simpan dengan Ctrl + Enter"
          onChange={(event) => setBody(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
              event.preventDefault()
              submit()
            }
          }}
          className="min-h-20 resize-y text-base leading-relaxed"
        />
        <PendingButton
          type="submit"
          className="self-end"
          disabled={!trimmed}
          isPending={create.isPending}
        >
          <Plus /> Add note
        </PendingButton>
      </PendingFieldset>
    </form>
  )
}
