"use client"

import { useState, type ReactNode } from "react"

import { Input } from "@/components/ui/input"
import { TIMER_LABEL_MAX } from "@/lib/ciputra/schemas"

import { PendingButton } from "../../../_components/pending-button"
import { PendingFieldset } from "../../../_components/pending-fieldset"
import type { TimerValues } from "./timer-dialog"

const MAX_MINUTES = 120

type Props = {
  submitLabel: ReactNode
  isPending: boolean
  onSubmit: (values: TimerValues) => void
}

export function QuickTimerForm({ submitLabel, isPending, onSubmit }: Props) {
  const [label, setLabel] = useState("")
  const [minutes, setMinutes] = useState("")
  const parsedMinutes = Number(minutes)
  const isValid =
    label.trim().length > 0 &&
    Number.isInteger(parsedMinutes) &&
    parsedMinutes >= 1 &&
    parsedMinutes <= MAX_MINUTES

  return (
    <form
      className="flex gap-2"
      onSubmit={(event) => {
        event.preventDefault()
        if (!isValid) return
        onSubmit({
          label: label.trim(),
          subtitle: null,
          minutes: parsedMinutes,
          tone: "brand",
        })
        setLabel("")
        setMinutes("")
      }}
    >
      <PendingFieldset isPending={isPending}>
        <Input
          aria-label="Timer title"
          value={label}
          maxLength={TIMER_LABEL_MAX}
          placeholder="e.g. Break"
          onChange={(event) => setLabel(event.target.value)}
          className="min-w-0 flex-1"
        />
        <Input
          aria-label="Minutes"
          type="number"
          inputMode="numeric"
          min={1}
          max={MAX_MINUTES}
          value={minutes}
          placeholder="Min"
          onChange={(event) => setMinutes(event.target.value)}
          className="w-16"
        />
        <PendingButton type="submit" disabled={!isValid} isPending={isPending}>
          {submitLabel}
        </PendingButton>
      </PendingFieldset>
    </form>
  )
}
