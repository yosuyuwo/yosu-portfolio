"use client"

import { useState, type ReactElement } from "react"

import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

import { PendingButton } from "./pending-button"
import { PendingFieldset } from "./pending-fieldset"

type Props = {
  trigger?: ReactElement
  open?: boolean
  onOpenChange?: (open: boolean) => void
  title: string
  label: string
  placeholder: string
  submitLabel: string
  initialName?: string
  maxLength: number
  onSubmit: (name: string) => Promise<unknown>
}

export function NameDialog({
  trigger,
  open,
  onOpenChange,
  title,
  label,
  placeholder,
  submitLabel,
  initialName = "",
  maxLength,
  onSubmit,
}: Props) {
  const [ownOpen, setOwnOpen] = useState(false)
  const isOpen = open ?? ownOpen
  const [name, setName] = useState(initialName)
  const [error, setError] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  function setIsOpen(next: boolean) {
    setOwnOpen(next)
    onOpenChange?.(next)
    if (next) {
      setName(initialName)
      setError(null)
    }
  }

  async function handleSubmit() {
    const trimmed = name.trim()
    if (!trimmed) {
      setError(`${label} is required`)
      return
    }
    setIsSaving(true)
    try {
      await onSubmit(trimmed)
      setIsOpen(false)
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Could not save. Try again."
      )
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      {trigger && <DialogTrigger render={trigger} />}
      <DialogContent className="sm:max-w-md">
        <form
          noValidate
          className="flex flex-col gap-5"
          onSubmit={(event) => {
            event.preventDefault()
            void handleSubmit()
          }}
        >
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
          </DialogHeader>
          <PendingFieldset isPending={isSaving}>
            <Field data-invalid={Boolean(error)}>
              <FieldLabel htmlFor="item-name">{label}</FieldLabel>
              <Input
                id="item-name"
                autoFocus
                value={name}
                maxLength={maxLength}
                placeholder={placeholder}
                aria-invalid={Boolean(error)}
                onChange={(event) => {
                  setName(event.target.value)
                  setError(null)
                }}
              />
              {error && <FieldError>{error}</FieldError>}
            </Field>
            <DialogFooter>
              <PendingButton
                type="submit"
                isPending={isSaving}
                pendingLabel="Saving…"
              >
                {submitLabel}
              </PendingButton>
            </DialogFooter>
          </PendingFieldset>
        </form>
      </DialogContent>
    </Dialog>
  )
}
