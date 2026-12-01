"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { SLIDE_TONES, type SlideTone } from "@/lib/ciputra/deck"
import { TIMER_LABEL_MAX, TIMER_SUBTITLE_MAX } from "@/lib/ciputra/schemas"
import { cn } from "@/lib/utils"

import { PendingButton } from "../../../_components/pending-button"
import { PendingFieldset } from "../../../_components/pending-fieldset"
import { TIMER_STAGE_CLOCK, TimerStage } from "../../../_components/timer-stage"
import { SLIDE_TONE_CLASS } from "../../../_lib/slide-tone"

const MAX_MINUTES = 120

export const TONE_LABELS: Record<SlideTone, string> = {
  paper: "Paper",
  ink: "Ink",
  brand: "Green",
  hire: "Orange",
  blue: "Blue",
  violet: "Violet",
  amber: "Amber",
  rose: "Rose",
}

export type TimerValues = {
  label: string
  subtitle: string | null
  minutes: number
  tone: SlideTone
}

const BLANK: TimerValues = {
  label: "",
  subtitle: null,
  minutes: 5,
  tone: "brand",
}

type Props = {
  isOpen: boolean
  initial?: TimerValues
  isPending: boolean
  onSubmit: (values: TimerValues) => void
  onClose: () => void
}

export function TimerDialog({
  isOpen,
  initial,
  isPending,
  onSubmit,
  onClose,
}: Props) {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>{initial ? "Edit timer" : "New timer"}</DialogTitle>
        </DialogHeader>
        {isOpen && (
          <TimerFields
            initial={initial ?? BLANK}
            isPending={isPending}
            submitLabel={initial ? "Save" : "Add timer"}
            onSubmit={onSubmit}
            onCancel={onClose}
          />
        )}
      </DialogContent>
    </Dialog>
  )
}

type FieldsProps = {
  initial: TimerValues
  isPending: boolean
  submitLabel: string
  onSubmit: (values: TimerValues) => void
  onCancel: () => void
}

function TimerFields({
  initial,
  isPending,
  submitLabel,
  onSubmit,
  onCancel,
}: FieldsProps) {
  const [label, setLabel] = useState(initial.label)
  const [subtitle, setSubtitle] = useState(initial.subtitle ?? "")
  const [minutes, setMinutes] = useState(String(initial.minutes))
  const [tone, setTone] = useState<SlideTone>(initial.tone)
  const parsedMinutes = Number(minutes)
  const isValid =
    label.trim().length > 0 &&
    Number.isInteger(parsedMinutes) &&
    parsedMinutes >= 1 &&
    parsedMinutes <= MAX_MINUTES

  return (
    <form
      className="flex flex-col gap-6"
      onSubmit={(event) => {
        event.preventDefault()
        if (!isValid) return
        onSubmit({
          label: label.trim(),
          subtitle: subtitle.trim() || null,
          minutes: parsedMinutes,
          tone,
        })
      }}
    >
      <TimerStage
        label={label.trim() || "Timer title"}
        subtitle={subtitle.trim() || null}
        tone={tone}
        className="rounded-xl ring-1 ring-foreground/10"
        clock={
          <span className={cn("font-mono tabular-nums", TIMER_STAGE_CLOCK)}>
            {isValid ? parsedMinutes : 0}:00
          </span>
        }
      />
      <PendingFieldset isPending={isPending}>
        <div className="grid gap-4 sm:grid-cols-[1fr_6rem]">
          <Field>
            <FieldLabel>Title</FieldLabel>
            <Input
              value={label}
              maxLength={TIMER_LABEL_MAX}
              placeholder="e.g. Build"
              onChange={(event) => setLabel(event.target.value)}
            />
          </Field>
          <Field>
            <FieldLabel>Minutes</FieldLabel>
            <Input
              type="number"
              inputMode="numeric"
              min={1}
              max={MAX_MINUTES}
              value={minutes}
              placeholder="e.g. 5"
              onChange={(event) => setMinutes(event.target.value)}
            />
          </Field>
          <Field className="sm:col-span-2">
            <FieldLabel>Subtitle</FieldLabel>
            <Input
              value={subtitle}
              maxLength={TIMER_SUBTITLE_MAX}
              placeholder="Optional, e.g. Simpan brief dan catatan di Files."
              onChange={(event) => setSubtitle(event.target.value)}
            />
          </Field>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium">Background and text</p>
          <ToggleGroup
            aria-label="Background and text"
            value={[tone]}
            onValueChange={(next) => {
              const picked = SLIDE_TONES.find((entry) => entry === next[0])
              if (picked) setTone(picked)
            }}
            className="flex-wrap"
          >
            {SLIDE_TONES.map((entry) => (
              <ToggleGroupItem
                key={entry}
                value={entry}
                aria-label={TONE_LABELS[entry]}
                className={cn(
                  "h-auto flex-col gap-1 px-3 py-2 ring-1 ring-foreground/10 hover:bg-background aria-pressed:bg-background aria-pressed:ring-2 aria-pressed:ring-ring aria-pressed:ring-offset-2 aria-pressed:ring-offset-popover",
                  "bg-background text-foreground",
                  SLIDE_TONE_CLASS[entry]
                )}
              >
                <span className="text-base leading-none font-semibold tracking-[-0.04em]">
                  Aa
                </span>
                <span className="text-[11px] text-muted-foreground">
                  {TONE_LABELS[entry]}
                </span>
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
        <DialogFooter>
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
          <PendingButton
            type="submit"
            disabled={!isValid}
            isPending={isPending}
            pendingLabel="Saving…"
          >
            {submitLabel}
          </PendingButton>
        </DialogFooter>
      </PendingFieldset>
    </form>
  )
}
