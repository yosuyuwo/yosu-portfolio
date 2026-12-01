import type { ReactNode } from "react"

import type { SlideTone } from "@/lib/ciputra/deck"
import { cn } from "@/lib/utils"

import { StageFrame, STAGE_DISPLAY } from "./stage-frame"

export const TIMER_STAGE_CLOCK =
  "text-[22cqw] leading-[0.78] font-semibold tracking-[-0.07em] data-done:text-[12cqw]"

type Props = {
  label: string
  subtitle: string | null
  tone: SlideTone
  clock: ReactNode
  className?: string
}

export function TimerStage({ label, subtitle, tone, clock, className }: Props) {
  return (
    <StageFrame tone={tone} meta="Timer" className={className}>
      <div className="flex min-h-0 flex-1 flex-col justify-between gap-[3cqw]">
        <div className="grid grid-cols-12 gap-x-[2cqw]">
          <h1
            className={cn(
              STAGE_DISPLAY,
              "col-span-7 text-[5.4cqw] leading-[0.95] break-words"
            )}
          >
            {label}
          </h1>
          {subtitle && (
            <p className="col-span-4 col-start-9 pt-[0.8cqw] text-[1.8cqw] leading-snug text-pretty text-muted-foreground">
              {subtitle}
            </p>
          )}
        </div>
        {clock}
      </div>
    </StageFrame>
  )
}
