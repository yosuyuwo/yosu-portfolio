"use client"

import { useMutation, useQuery } from "@tanstack/react-query"
import { useState } from "react"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useTRPC } from "@/lib/trpc/client"

import { Countdown } from "../../../_components/countdown"
import { hasTimer, type TimerState } from "../../../_components/timer-badge"
import { PendingButton } from "../../../_components/pending-button"
import { usePresenterRefresh } from "../_hooks/use-presenter-action"
import { Panel } from "./panel"
import { QuickTimerForm } from "./quick-timer-form"
import { TimerControls } from "./timer-controls"

const WARNING_SECONDS = 60

type Props = {
  timer: TimerState
  serverNow: string
}

export function SlideTimerPanel({ timer, serverNow }: Props) {
  if (!hasTimer(timer)) return <TimerPicker />
  return (
    <Panel title={timer.timerLabel ?? "Timer"}>
      <Countdown
        endsAt={timer.timerEndsAt}
        pausedSeconds={timer.timerSeconds}
        serverNow={serverNow}
        warningSeconds={WARNING_SECONDS}
        className="text-4xl"
      />
      <TimerControls state={timer} isCompact />
    </Panel>
  )
}

function TimerPicker() {
  const trpc = useTRPC()
  const timers = useQuery(trpc.ciputra.prep.timers.queryOptions())
  const refresh = usePresenterRefresh()
  const pick = useMutation(trpc.ciputra.prep.pickTimer.mutationOptions(refresh))
  const create = useMutation(
    trpc.ciputra.prep.createTimer.mutationOptions({
      ...refresh,
      onSuccess: ({ id }) => pick.mutate({ timerId: id }),
    })
  )
  const items = (timers.data ?? []).map((entry) => ({
    value: entry.id,
    label: `${entry.label} · ${entry.minutes} min`,
  }))
  const [chosen, setChosen] = useState<string | null>(null)
  const timerId = chosen ?? items[0]?.value ?? null

  return (
    <Panel title="Timer">
      <p className="text-sm text-muted-foreground">
        Shows in the bottom-right corner of the slide.
      </p>
      <div className="flex gap-2">
        <Select
          items={items}
          value={timerId}
          onValueChange={(next) => setChosen(next)}
        >
          <SelectTrigger className="min-w-0 flex-1" aria-label="Timer">
            <SelectValue placeholder="No timers yet" />
          </SelectTrigger>
          <SelectContent>
            {items.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <PendingButton
          type="button"
          disabled={!timerId || create.isPending}
          isPending={pick.isPending && !create.isPending}
          onClick={() => timerId && pick.mutate({ timerId })}
        >
          Pick
        </PendingButton>
      </div>
      <div className="flex flex-col gap-2 border-t pt-4">
        <p className="text-sm text-muted-foreground">
          Or add one now; it waits in the corner until you press Start.
        </p>
        <QuickTimerForm
          submitLabel="Add"
          isPending={create.isPending || pick.isPending}
          onSubmit={(values) => create.mutate(values)}
        />
      </div>
    </Panel>
  )
}
