"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { Textarea } from "@/components/ui/textarea"
import { PRESENTER_NOTE_MAX } from "@/lib/ciputra/schemas"
import { cn } from "@/lib/utils"

type Props = {
  value: string
  label: string
  placeholder: string
  isSaving: boolean
  onSave: (body: string) => void
  className?: string
}

export function NoteTextarea({
  value,
  label,
  placeholder,
  isSaving,
  onSave,
  className,
}: Props) {
  const [draft, setDraft] = useState(value)
  const isDirty = draft !== value

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <Textarea
        aria-label={label}
        value={draft}
        maxLength={PRESENTER_NOTE_MAX}
        placeholder={placeholder}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={() => {
          if (isDirty) onSave(draft)
        }}
        className="min-h-24 resize-y border-transparent bg-background/60 text-base leading-relaxed"
      />
      <p
        aria-live="polite"
        className="flex min-h-4 items-center gap-1.5 text-xs text-muted-foreground"
      >
        {isSaving && <Spinner className="size-3" />}
        {isSaving ? "Saving…" : isDirty ? "Saves when you click away." : null}
        {isDirty && !isSaving && (
          <Button
            type="button"
            variant="link"
            size="sm"
            className="ml-1 h-auto p-0 text-xs"
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => setDraft(value)}
          >
            Undo
          </Button>
        )}
      </p>
    </div>
  )
}
