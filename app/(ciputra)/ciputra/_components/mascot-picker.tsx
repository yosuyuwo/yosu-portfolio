"use client"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { MASCOTS, type Mascot as MascotName } from "@/lib/ciputra/identity"

import { Mascot } from "./mascot"

type Props = {
  value: MascotName | null
  taken: readonly string[]
  onChange: (mascot: MascotName) => void
}

export function MascotPicker({ value, taken, onChange }: Props) {
  return (
    <fieldset className="flex flex-col gap-1.5">
      <legend className="text-sm font-medium">Your team&apos;s mascot</legend>
      <p className="-mt-1 text-xs text-muted-foreground">
        Faded ones belong to other teams.
      </p>
      <ToggleGroup
        aria-label="Team mascot"
        value={value ? [value] : []}
        onValueChange={(next) => {
          const picked = MASCOTS.find((mascot) => mascot === next[0])
          if (picked) onChange(picked)
        }}
        spacing={2}
        className="grid w-full grid-cols-4"
      >
        {MASCOTS.map((mascot) => (
          <ToggleGroupItem
            key={mascot}
            value={mascot}
            disabled={taken.includes(mascot)}
            variant="outline"
            className="tap-scale h-auto w-full rounded-2xl p-2 disabled:opacity-25 data-[pressed]:border-brand data-[pressed]:bg-brand/10 data-[pressed]:ring-2 data-[pressed]:ring-brand"
          >
            <Mascot mascot={mascot} className="size-full max-w-16" />
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </fieldset>
  )
}
