"use client"

import NumberFlow from "@number-flow/react"
import { useQuery } from "@tanstack/react-query"

import { useTRPC } from "@/lib/trpc/client"
import { cn } from "@/lib/utils"

import { Mascot } from "../../../../_components/mascot"
import { StageFrame, STAGE_DISPLAY } from "../../../../_components/stage-frame"
import { LIVE_QUERY_OPTIONS } from "../../../../_lib/live-query"

type Props = {
  pitchingTeamId: string | null
}

export function PitchScreen({ pitchingTeamId }: Props) {
  const trpc = useTRPC()
  const teams = useQuery({
    ...trpc.ciputra.teams.list.queryOptions(),
    ...LIVE_QUERY_OPTIONS,
  })
  const progress = useQuery({
    ...trpc.ciputra.presenter.voteProgress.queryOptions(),
    ...LIVE_QUERY_OPTIONS,
  })
  const team = teams.data?.find((entry) => entry.id === pitchingTeamId)

  if (!team) {
    return (
      <StageFrame tone="brand" meta="Pitch">
        <h1
          className={cn(
            STAGE_DISPLAY,
            "mt-auto max-w-[70cqw] text-[8cqw] leading-[0.9]"
          )}
        >
          Pitching starts soon
        </h1>
      </StageFrame>
    )
  }

  const voted = progress.data?.voted ?? 0
  const eligible = progress.data?.eligible ?? 0
  const share = eligible > 0 ? voted / eligible : 0

  return (
    <StageFrame tone="brand" meta="Pitch">
      <div className="flex min-h-0 flex-1 flex-col justify-end gap-[5cqw]">
        <div className="flex items-end gap-[3cqw]">
          <Mascot mascot={team.mascot} className="size-[13cqw] shrink-0" />
          <div className="min-w-0">
            <h1 className={cn(STAGE_DISPLAY, "text-[8cqw] leading-[0.9]")}>
              {team.companyName ?? team.name}
            </h1>
            {team.companyName && (
              <p className="mt-[1cqw] text-[2cqw] text-muted-foreground">
                {team.name}
              </p>
            )}
          </div>
        </div>
        <div className="flex flex-col gap-[1cqw]">
          <p className="text-[1.5cqw] font-medium tabular-nums">
            Pitching now · <NumberFlow value={voted} /> of {eligible} voted
          </p>
          <span className="relative h-[0.4cqw] bg-foreground/15">
            <span
              className="absolute inset-0 origin-left bg-primary transition-transform duration-slow ease-out-expo"
              style={{ transform: `scaleX(${share})` }}
            />
          </span>
        </div>
      </div>
    </StageFrame>
  )
}
