"use client"

import { useMutation } from "@tanstack/react-query"
import { useEffect, useState } from "react"

import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MAX_NOTE_LENGTH } from "@/lib/ciputra/schemas"
import { useTRPC } from "@/lib/trpc/client"

import { StudentAvatar } from "../../../../../../_components/student-avatar"
import { errorMessage } from "../../../../../../_lib/errors"
import { useNotePresence } from "../_hooks/use-note-presence"
import { ConflictDialog } from "./conflict-dialog"
import { PresenceBar } from "./presence-bar"

const AUTOSAVE_DELAY_MS = 2000

type Member = { id: string; name: string; color: string }

export type LoadedNote = {
  id: string
  name: string
  body: string
  version: number
  updatedBy: string | null
}

type Snapshot = { name: string; body: string; version: number }

type Conflict = Snapshot & { updatedBy: string | null }

type Props = {
  note: LoadedNote
  self: Member
  members: ReadonlyMap<string, Member>
}

export function NoteDraft({ note, self, members }: Props) {
  const trpc = useTRPC()
  const [name, setName] = useState(note.name)
  const [body, setBody] = useState(note.body)
  const [saved, setSaved] = useState<Snapshot>({
    name: note.name,
    body: note.body,
    version: note.version,
  })
  const [lastEditor, setLastEditor] = useState(note.updatedBy)
  const [conflict, setConflict] = useState<Conflict | null>(null)
  const [seenVersion, setSeenVersion] = useState(note.version)
  const { visitors, markTyping } = useNotePresence(note.id, {
    studentId: self.id,
    name: self.name,
    color: self.color,
  })

  const isDirty = name !== saved.name || body !== saved.body

  // see docs/adr/0004-ciputra-version-checked-saves.md
  if (note.version !== seenVersion) {
    setSeenVersion(note.version)
    if (note.version > saved.version && !isDirty) {
      setName(note.name)
      setBody(note.body)
      setSaved({ name: note.name, body: note.body, version: note.version })
      setLastEditor(note.updatedBy)
    }
  }

  const save = useMutation(
    trpc.ciputra.files.saveNote.mutationOptions({
      onSuccess: (result, sent) => {
        if (result.status === "saved") {
          setSaved({
            name: sent.name,
            body: sent.body,
            version: result.version,
          })
          setLastEditor(self.id)
          return
        }
        setConflict(result.current)
      },
    })
  )
  const {
    mutate: saveNote,
    isPending: isSaving,
    isError: hasSaveError,
    reset: resetSave,
  } = save

  useEffect(() => {
    if (!isDirty || conflict || isSaving || hasSaveError || !name.trim()) return
    const id = setTimeout(
      () =>
        saveNote({
          id: note.id,
          name: name.trim(),
          body,
          baseVersion: saved.version,
        }),
      AUTOSAVE_DELAY_MS
    )
    return () => clearTimeout(id)
  }, [
    body,
    conflict,
    hasSaveError,
    isDirty,
    isSaving,
    name,
    note.id,
    saveNote,
    saved.version,
  ])

  function handleUseTheirs() {
    if (!conflict) return
    setName(conflict.name)
    setBody(conflict.body)
    setSaved(conflict)
    setLastEditor(conflict.updatedBy)
    setConflict(null)
  }

  function handleKeepMine() {
    if (!conflict) return
    setSaved((current) => ({ ...current, version: conflict.version }))
    setConflict(null)
  }

  const editor = lastEditor ? members.get(lastEditor) : undefined
  const status = save.isError
    ? errorMessage(save.error)
    : isSaving
      ? "Saving…"
      : isDirty
        ? "Unsaved changes"
        : "All changes saved"
  const conflictEditor = conflict?.updatedBy
    ? members.get(conflict.updatedBy)?.name
    : undefined

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <PresenceBar visitors={visitors} />
        <p className="text-xs text-muted-foreground" aria-live="polite">
          {status}
        </p>
      </div>
      <Field>
        <FieldLabel htmlFor="note-name" className="sr-only">
          Note name
        </FieldLabel>
        <Input
          id="note-name"
          value={name}
          maxLength={120}
          placeholder="Note name, e.g. Japan market research"
          className="h-12 border-0 bg-transparent px-0 font-serif text-2xl shadow-none focus-visible:ring-0 md:text-3xl"
          onChange={(event) => {
            setName(event.target.value)
            resetSave()
            markTyping()
          }}
        />
      </Field>
      <Field>
        <FieldLabel htmlFor="note-body" className="sr-only">
          Note
        </FieldLabel>
        <Textarea
          id="note-body"
          value={body}
          maxLength={MAX_NOTE_LENGTH}
          placeholder="Write anything: prompts that worked, facts to double-check, your pitch draft…"
          className="min-h-[55dvh] resize-y rounded-xl bg-card p-4 text-base leading-relaxed"
          onChange={(event) => {
            setBody(event.target.value)
            resetSave()
            markTyping()
          }}
        />
      </Field>
      {editor && (
        <p className="flex items-center gap-2 text-xs text-muted-foreground">
          <StudentAvatar
            name={editor.name}
            color={editor.color}
            className="size-5 text-[9px]"
          />
          Last edited by {editor.id === self.id ? "you" : editor.name}
        </p>
      )}
      <ConflictDialog
        isOpen={Boolean(conflict)}
        editorName={conflictEditor ?? "A teammate"}
        theirBody={conflict?.body ?? ""}
        onUseTheirs={handleUseTheirs}
        onKeepMine={handleKeepMine}
      />
    </div>
  )
}
