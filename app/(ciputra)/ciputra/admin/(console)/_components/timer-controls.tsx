"use client"

import { useMutation } from "@tanstack/react-query"
import { Pause, Play, RotateCcw, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { TIMER_STEPS_MINUTES } from "@/lib/ciputra/schemas"
import type { SessionState } from "@/lib/ciputra/session"
import { useTRPC } from "@/lib/trpc/client"
import { cn } from "@/lib/utils"

import { PendingButton } from "../../../_components/pending-button"
import { usePresenterRefresh } from "../_hooks/use-presenter-action"
import { IconAction } from "./icon-action"

type Props = {
  state: Pick<SessionState, "timerEndsAt" | "timerSeconds">
  isCompact?: boolean
}

export function TimerControls({ state, isCompact = false }: Props) {
  const trpc = useTRPC()
  const refresh = usePresenterRefresh()
  const start = useMutation(
    trpc.ciputra.prep.startTimer.mutationOptions(refresh)
  )
  const pause = useMutation(
    trpc.ciputra.prep.pauseTimer.mutationOptions(refresh)
  )
  const reset = useMutation(
    trpc.ciputra.prep.resetTimer.mutationOptions(refresh)
  )
  const adjust = useMutation(
    trpc.ciputra.prep.adjustTimer.mutationOptions(refresh)
  )
  const clear = useMutation(
    trpc.ciputra.prep.clearTimer.mutationOptions(refresh)
  )
  const isBusy =
    start.isPending ||
    pause.isPending ||
    reset.isPending ||
    adjust.isPending ||
    clear.isPending
  const isRunning = start.isPending
    ? true
    : pause.isPending
      ? false
      : Boolean(state.timerEndsAt)
  const steps = isCompact
    ? TIMER_STEPS_MINUTES.slice(0, 1)
    : TIMER_STEPS_MINUTES

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        {isRunning ? (
          <PendingButton
            type="button"
            size={isCompact ? "default" : "lg"}
            variant="outline"
            disabled={isBusy}
            isPending={start.isPending}
            onClick={() => pause.mutate()}
            className="flex-1"
          >
            <Pause /> Pause
          </PendingButton>
        ) : (
          <PendingButton
            type="button"
            size={isCompact ? "default" : "lg"}
            disabled={isBusy || state.timerSeconds === 0}
            isPending={pause.isPending}
            onClick={() => start.mutate()}
            className="flex-1 bg-live text-white hover:bg-live/90"
          >
            <Play /> Start
          </PendingButton>
        )}
        <IconAction
          label="Reset to full time"
          disabled={isBusy}
          onClick={() => reset.mutate()}
        >
          {reset.isPending ? <Spinner /> : <RotateCcw />}
        </IconAction>
        <IconAction
          label="Clear timer"
          disabled={isBusy}
          onClick={() => clear.mutate()}
        >
          {clear.isPending ? <Spinner /> : <X />}
        </IconAction>
      </div>
      <div
        className={cn("grid gap-2", isCompact ? "grid-cols-2" : "grid-cols-3")}
      >
        {steps.flatMap((minutes) => [
          <Button
            key={`plus-${minutes}`}
            type="button"
            variant="outline"
            size="sm"
            disabled={adjust.isPending}
            onClick={() => adjust.mutate({ minutes })}
            className={cn(!isCompact && "order-1")}
          >
            +{minutes} min
          </Button>,
          <Button
            key={`minus-${minutes}`}
            type="button"
            variant="ghost"
            size="sm"
            disabled={adjust.isPending}
            onClick={() => adjust.mutate({ minutes: -minutes })}
            className={cn(!isCompact && "order-2")}
          >
            −{minutes} min
          </Button>,
        ])}
      </div>
    </div>
  )
}
