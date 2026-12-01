"use client"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

const RATINGS = [1, 2, 3, 4, 5] as const

type Props = {
  label: string
  hint: string
  value: number | null
  isDisabled: boolean
  onChange: (value: number) => void
}

export function RatingRow({ label, hint, value, isDisabled, onChange }: Props) {
  return (
    <fieldset className="flex flex-col gap-3" disabled={isDisabled}>
      <legend className="flex w-full items-baseline justify-between gap-3">
        <span className="font-serif text-2xl font-normal tracking-[-0.025em]">
          {label}
        </span>
        <span className="text-sm text-muted-foreground tabular-nums">
          {value ? `${value} / 5` : "Not rated"}
        </span>
      </legend>
      <p className="-mt-1 text-sm text-muted-foreground">{hint}</p>
      <ToggleGroup
        aria-label={label}
        value={value ? [String(value)] : []}
        onValueChange={(next) => {
          const picked = Number(next[0])
          if (picked) onChange(picked)
        }}
        spacing={2}
        className="grid w-full grid-cols-5"
      >
        {RATINGS.map((rating) => (
          <ToggleGroupItem
            key={rating}
            value={String(rating)}
            aria-label={`${rating} out of 5`}
            variant="outline"
            className="h-14 w-full text-lg font-semibold data-[pressed]:border-primary data-[pressed]:bg-primary data-[pressed]:text-primary-foreground"
          >
            {rating}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </fieldset>
  )
}
