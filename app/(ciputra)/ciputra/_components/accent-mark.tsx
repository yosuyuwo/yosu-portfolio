import type { Accent } from "@/lib/ciputra/deck"
import { cn } from "@/lib/utils"

import { ACCENT_COLOR } from "../_lib/accent"

export function AccentMark({
  accent,
  className,
}: {
  accent: Accent
  className?: string
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-block size-[0.62em] shrink-0 rounded-[0.08em] align-baseline",
        className
      )}
      style={{ backgroundColor: ACCENT_COLOR[accent] }}
    />
  )
}
