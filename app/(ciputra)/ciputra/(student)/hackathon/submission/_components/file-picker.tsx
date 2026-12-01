"use client"

import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export type UploadOption = { id: string; name: string; mime: string | null }

const NONE = "none"

type SingleProps = {
  id: string
  label: string
  hint: string
  value: string | null
  options: readonly UploadOption[]
  onChange: (value: string | null) => void
}

export function SingleFilePicker({
  id,
  label,
  hint,
  value,
  options,
  onChange,
}: SingleProps) {
  const items = [
    { value: NONE, label: "No file" },
    ...options.map((file) => ({ value: file.id, label: file.name })),
  ]
  const current =
    value && options.some((file) => file.id === value) ? value : NONE
  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Select
        items={items}
        value={current}
        onValueChange={(next) => onChange(!next || next === NONE ? null : next)}
      >
        <SelectTrigger id={id} className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {items.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <FieldDescription>{hint}</FieldDescription>
    </Field>
  )
}

type MultiProps = {
  label: string
  hint: string
  value: readonly string[]
  options: readonly UploadOption[]
  max: number
  onChange: (value: string[]) => void
}

export function MultiFilePicker({
  label,
  hint,
  value,
  options,
  max,
  onChange,
}: MultiProps) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="text-sm font-medium">{label}</legend>
      <p className="text-sm text-muted-foreground">{hint}</p>
      {options.length === 0 ? (
        <p className="rounded-lg bg-muted px-3 py-2 text-sm text-muted-foreground">
          No images uploaded yet.
        </p>
      ) : (
        <ul className="mt-1 flex flex-col gap-1">
          {options.map((file) => {
            const isChecked = value.includes(file.id)
            return (
              <li key={file.id}>
                <label className="flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-muted">
                  <Checkbox
                    checked={isChecked}
                    disabled={!isChecked && value.length >= max}
                    onCheckedChange={(checked) =>
                      onChange(
                        checked
                          ? [...value, file.id]
                          : value.filter((id) => id !== file.id)
                      )
                    }
                  />
                  <span className="truncate text-sm">{file.name}</span>
                </label>
              </li>
            )
          })}
        </ul>
      )}
    </fieldset>
  )
}
