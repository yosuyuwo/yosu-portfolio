import type { CSSProperties, ReactNode } from "react"

import { cn } from "@/lib/utils"

type Props = {
  share: number
  color: string
  className?: string
  children: ReactNode
}

const INVERTED = {
  "--foreground": "var(--background)",
  "--muted-foreground":
    "color-mix(in oklch, var(--background) 76%, transparent)",
} as CSSProperties

// the fill repeats the row in inverted colours and clips it to the share, so text flips colour exactly where the bar reaches
export function ShareFill({ share, color, className, children }: Props) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 text-foreground transition-[clip-path] duration-slow ease-out-expo select-none",
        className
      )}
      style={{
        ...INVERTED,
        backgroundColor: color,
        clipPath: `inset(0 ${100 - share}% 0 0)`,
      }}
    >
      {children}
    </div>
  )
}
