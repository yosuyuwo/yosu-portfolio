import type { ReactNode } from "react"

import type { SlideTone } from "@/lib/ciputra/deck"
import { cn } from "@/lib/utils"

import { SLIDE_TONE_CLASS } from "../_lib/slide-tone"
import { SiteTitle } from "./site-title"

export const STAGE_DISPLAY = "font-semibold tracking-[-0.05em] text-balance"

type Props = {
  tone: SlideTone
  meta: ReactNode
  progress?: number
  backdrop?: ReactNode
  children: ReactNode
  className?: string
}

export function StageFrame({
  tone,
  meta,
  progress,
  backdrop,
  children,
  className,
}: Props) {
  return (
    <div
      className={cn(
        "@container relative isolate aspect-video w-full overflow-hidden bg-background text-foreground",
        SLIDE_TONE_CLASS[tone],
        className
      )}
    >
      {backdrop}
      <div className="absolute inset-x-[5.5cqw] top-[3.6cqw] bottom-[4.4cqw] flex flex-col gap-[3.6cqw]">
        <header className="flex justify-between text-[1cqw] font-medium text-muted-foreground tabular-nums">
          <span>
            <SiteTitle />
          </span>
          <span>{meta}</span>
        </header>
        <div className="flex min-h-0 flex-1 flex-col">{children}</div>
      </div>
      {progress !== undefined && (
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-[0.2cqw]">
          <span
            className="block h-full origin-left bg-brand transition-transform duration-slow ease-out-expo"
            style={{ transform: `scaleX(${progress})` }}
          />
        </span>
      )}
    </div>
  )
}
