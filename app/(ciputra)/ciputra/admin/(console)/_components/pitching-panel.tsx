"use client"

import { useMutation, useQuery } from "@tanstack/react-query"

import { Progress } from "@/components/ui/progress"
import { useTRPC } from "@/lib/trpc/client"
import { cn } from "@/lib/utils"

import { Mascot } from "../../../_components/mascot"
import { LIVE_QUERY_OPTIONS } from "../../../_lib/live-query"
import { usePresenterRefresh } from "../_hooks/use-presenter-action"
import { Panel } from "./panel"

type Props = {
  pitchingTeamId: string | null
}

export function PitchingPanel({ pitchingTeamId }: Props) {
  const trpc = useTRPC()
  const teams = useQuery(trpc.ciputra.teams.list.queryOptions())
  const progress = useQuery({
    ...trpc.ciputra.presenter.voteProgress.queryOptions(),
    ...LIVE_QUERY_OPTIONS,
  })
  const setTeam = useMutation(
    trpc.ciputra.presenter.setPitchingTeam.mutationOptions(
      usePresenterRefresh()
    )
  )
  const current = setTeam.isPending ? setTeam.variables.teamId : pitchingTeamId
  const share =
    progress.data && progress.data.eligible > 0
      ? (progress.data.voted / progress.data.eligible) * 100
      : 0

  return (
    <Panel title="Now pitching">
      <ul className="grid grid-cols-2 gap-2">
        {(teams.data ?? []).map((team) => (
          <li key={team.id}>
            <button
              type="button"
              aria-pressed={team.id === current}
              onClick={() =>
                setTeam.mutate({ teamId: team.id === current ? null : team.id })
              }
              className={cn(
                "tap-scale flex w-full items-center gap-2 rounded-xl border p-2 text-left text-sm transition-[border-color,background-color] duration-fast hover:border-foreground/30",
                team.id === current &&
                  "border-primary bg-primary text-primary-foreground"
              )}
            >
              <Mascot mascot={team.mascot} className="size-8" />
              <span className="truncate font-medium">{team.name}</span>
            </button>
          </li>
        ))}
      </ul>
      {current && progress.data && (
        <div className="flex flex-col gap-2">
          <Progress value={share} aria-label="Votes received" />
          <p className="text-sm text-muted-foreground tabular-nums">
            {progress.data.voted} of {progress.data.eligible} students voted.
            Scores stay hidden until Reveal.
          </p>
        </div>
      )}
      <p className="text-xs text-muted-foreground">
        Picking a team opens voting for it. Votes for a team lock when you pick
        the next one.
      </p>
    </Panel>
  )
}
