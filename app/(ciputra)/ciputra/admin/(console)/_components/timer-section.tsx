"use client"

import { Skeleton } from "@/components/ui/skeleton"

import { useOverview } from "../_hooks/use-overview"
import { ProjectorBar } from "./projector-bar"
import { RunningTimerPanel } from "./running-timer-panel"
import { TimersPanel } from "./timers-panel"

export function TimerSection() {
  const overview = useOverview()

  return (
    <section aria-labelledby="timer-heading" className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h2
          id="timer-heading"
          className="font-serif text-2xl font-normal tracking-[-0.025em]"
        >
          Timer
        </h2>
        <p className="text-sm text-pretty text-muted-foreground">
          A picked timer sits in the corner of every projector screen until you
          clear it. Show it full screen when the room needs to see it big.
        </p>
      </div>
      {overview.data ? (
        <>
          <ProjectorBar target="timer" current={overview.data.state.screen} />
          <div className="grid items-start gap-4 md:grid-cols-2">
            <RunningTimerPanel
              state={overview.data.state}
              serverNow={overview.data.serverNow}
            />
            <TimersPanel pickedLabel={overview.data.state.timerLabel} />
          </div>
        </>
      ) : (
        <TimerSectionSkeleton />
      )}
    </section>
  )
}

export function TimerSectionSkeleton() {
  return (
    <div className="grid items-start gap-4 md:grid-cols-2" aria-busy>
      <Skeleton className="h-56 rounded-2xl" />
      <Skeleton className="h-72 rounded-2xl" />
    </div>
  )
}
