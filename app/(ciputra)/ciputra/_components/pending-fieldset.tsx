import type { ComponentProps } from "react"

import { cn } from "@/lib/utils"

type Props = ComponentProps<"fieldset"> & {
  isPending: boolean
}

export function PendingFieldset({
  isPending,
  disabled,
  className,
  ...props
}: Props) {
  return (
    <fieldset
      disabled={disabled || isPending}
      aria-busy={isPending || undefined}
      className={cn("contents", className)}
      {...props}
    />
  )
}
