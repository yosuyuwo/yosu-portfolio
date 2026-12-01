"use client"

import type { AnyFieldApi } from "@tanstack/react-form"
import { Link2, Plus, X } from "lucide-react"
import type { ReactNode } from "react"

import { Button } from "@/components/ui/button"
import { FieldError } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { MAX_SHARE_LINKS } from "@/lib/ciputra/schemas"

type Props = {
  field: AnyFieldApi
  renderLink: (index: number) => ReactNode
}

export function ShareLinksField({ field, renderLink }: Props) {
  const links = field.state.value as string[]
  return (
    <div className="flex flex-col gap-2">
      <ol className="flex flex-col gap-2">
        {links.map((_, index) => (
          <li key={index} className="flex items-start gap-2">
            <span className="mt-2.5 w-5 shrink-0 text-right text-sm text-muted-foreground tabular-nums">
              {index + 1}
            </span>
            <div className="min-w-0 flex-1">{renderLink(index)}</div>
            {links.length > 1 && (
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      aria-label="Remove link"
                      onClick={() => field.removeValue(index)}
                    />
                  }
                >
                  <X />
                </TooltipTrigger>
                <TooltipContent>Remove link</TooltipContent>
              </Tooltip>
            )}
          </li>
        ))}
      </ol>
      <Button
        type="button"
        variant="outline"
        className="self-start"
        disabled={links.length >= MAX_SHARE_LINKS}
        onClick={() => field.pushValue("")}
      >
        <Plus /> Add another link
      </Button>
    </div>
  )
}

type LinkInputProps = {
  field: AnyFieldApi
  index: number
}

export function ShareLinkInput({ field, index }: LinkInputProps) {
  const errors = field.state.meta.isTouched ? field.state.meta.errors : []
  return (
    <div className="flex flex-col gap-1">
      <div className="relative">
        <Link2 className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="url"
          inputMode="url"
          className="pl-9"
          aria-label={`Chat link ${index + 1}`}
          placeholder="https://chatgpt.com/share/…"
          value={field.state.value as string}
          aria-invalid={errors.length > 0}
          onBlur={field.handleBlur}
          onChange={(event) => field.handleChange(event.target.value)}
        />
      </div>
      <FieldError errors={errors} />
    </div>
  )
}
