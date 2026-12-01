import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

import {
  hasTimer,
  TimerBadge,
  type TimerState,
} from "../../../_components/timer-badge"

type Props = {
  timer: TimerState | null
  serverNow: string
  children: ReactNode
  className?: string
}

/** Wraps a stage so the running timer can sit in its bottom-right corner. */
export function TimerOverlay({ timer, serverNow, children, className }: Props) {
  return (
    <div className={cn("@container relative", className)}>
      {children}
      {timer && hasTimer(timer) && (
        <TimerBadge timer={timer} serverNow={serverNow} />
      )}
    </div>
  )
}

/** Letterboxes a 16:9 stage inside the nearest size container, the projector or its preview. */
export function ProjectorCanvas({
  children,
  ...overlay
}: Omit<Props, "className">) {
  return (
    <div className="flex h-full items-center justify-center overflow-hidden bg-black">
      <TimerOverlay
        {...overlay}
        className="w-[min(100cqw,calc(100cqh*16/9))] overflow-hidden"
      >
        {children}
      </TimerOverlay>
    </div>
  )
}
