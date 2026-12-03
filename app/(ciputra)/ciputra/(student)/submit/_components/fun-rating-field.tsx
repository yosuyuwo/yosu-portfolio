"use client"

import type { AnyFieldApi } from "@tanstack/react-form"
import { useId } from "react"

import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

const RATINGS = [1, 2, 3, 4, 5] as const

function ratingLabel(rating: number, lowLabel: string, highLabel: string) {
  const ends: Record<number, string> = { 1: lowLabel, 5: highLabel }
  return ends[rating] ? `${rating} dari 5, ${ends[rating]}` : `${rating} dari 5`
}

type Props = {
  field: AnyFieldApi
  label: string
  lowLabel: string
  highLabel: string
}

export function FunRatingField({ field, label, lowLabel, highLabel }: Props) {
  const labelId = useId()
  const value = field.state.value as number | null
  const errors = field.state.meta.isTouched ? field.state.meta.errors : []

  return (
    <Field data-invalid={errors.length > 0} className="gap-2">
      <div className="flex items-baseline justify-between gap-3">
        <FieldLabel id={labelId}>{label}</FieldLabel>
        <span className="text-sm text-muted-foreground tabular-nums">
          {value ? `${value} / 5` : "Belum dipilih"}
        </span>
      </div>
      <ToggleGroup
        aria-labelledby={labelId}
        value={value ? [String(value)] : []}
        onValueChange={(next) => {
          const picked = Number(next[0])
          if (picked) field.handleChange(picked)
          field.handleBlur()
        }}
        spacing={2}
        className="grid w-full grid-cols-5"
      >
        {RATINGS.map((rating) => (
          <ToggleGroupItem
            key={rating}
            value={String(rating)}
            aria-label={ratingLabel(rating, lowLabel, highLabel)}
            variant="outline"
            className="h-12 w-full text-base font-semibold data-[pressed]:border-primary data-[pressed]:bg-primary data-[pressed]:text-primary-foreground"
          >
            {rating}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <div
        aria-hidden
        className="flex justify-between text-xs text-muted-foreground"
      >
        <span>{lowLabel}</span>
        <span>{highLabel}</span>
      </div>
      <FieldError errors={errors} />
    </Field>
  )
}
