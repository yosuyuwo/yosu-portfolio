import type { ComponentProps, ReactNode } from "react"

import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"

type Props = ComponentProps<typeof Button> & {
  isPending: boolean
  pendingLabel?: ReactNode
}

export function PendingButton({
  isPending,
  pendingLabel,
  disabled,
  className,
  children,
  ...props
}: Props) {
  return (
    <Button
      disabled={disabled || isPending}
      aria-busy={isPending || undefined}
      className={cn(
        isPending && "[&>svg:not([data-slot=spinner])]:hidden",
        className
      )}
      {...props}
    >
      {isPending && <Spinner />}
      {isPending ? (pendingLabel ?? children) : children}
    </Button>
  )
}
