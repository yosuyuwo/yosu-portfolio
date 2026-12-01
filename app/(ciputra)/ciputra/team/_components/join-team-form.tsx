"use client"

import { useMutation, useQuery } from "@tanstack/react-query"
import { Check } from "lucide-react"
import { useState } from "react"

import { Skeleton } from "@/components/ui/skeleton"
import { useTRPC } from "@/lib/trpc/client"
import { cn } from "@/lib/utils"

import { Mascot } from "../../_components/mascot"
import { PendingButton } from "../../_components/pending-button"
import { errorMessage } from "../../_lib/errors"
import { LIVE_QUERY_OPTIONS } from "../../_lib/live-query"

type Props = {
  onJoined: () => void
}

export function JoinTeamForm({ onJoined }: Props) {
  const trpc = useTRPC()
  const teams = useQuery({
    ...trpc.ciputra.membership.teams.queryOptions(),
    ...LIVE_QUERY_OPTIONS,
  })
  const join = useMutation(
    trpc.ciputra.membership.joinTeam.mutationOptions({ onSuccess: onJoined })
  )
  const [pickedId, setPickedId] = useState<string | null>(null)

  const teamList = teams.data ?? []
  const picked = teamList.find((team) => team.id === pickedId) ?? null
  const isBusy = join.isPending || join.isSuccess

  if (teams.isPending) {
    return (
      <div className="flex flex-col gap-3">
        <Skeleton className="h-20 rounded-2xl" />
        <Skeleton className="h-20 rounded-2xl" />
      </div>
    )
  }

  if (teamList.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed p-6 text-center text-sm text-muted-foreground">
        No teams yet. Create one, and your friends will find it here.
      </p>
    )
  }

  return (
    <form
      noValidate
      className="flex flex-col gap-6"
      onSubmit={(event) => {
        event.preventDefault()
        if (picked) join.mutate({ teamId: picked.id })
      }}
    >
      <fieldset disabled={isBusy} className="flex flex-col gap-2">
        <legend className="mb-2 text-sm font-medium">Pick your team</legend>
        {teamList.map((team) => {
          const isPicked = team.id === pickedId
          return (
            <label
              key={team.id}
              className={cn(
                "flex cursor-pointer items-center gap-4 rounded-2xl border p-3 transition-[background-color,border-color] duration-fast hover:bg-muted/60 has-focus-visible:ring-3 has-focus-visible:ring-ring/50",
                isPicked &&
                  "bg-brand/10 pl-3 shadow-[inset_3px_0_0_var(--brand)] hover:bg-brand/10"
              )}
            >
              <input
                type="radio"
                name="team"
                value={team.id}
                checked={isPicked}
                onChange={() => setPickedId(team.id)}
                className="sr-only"
              />
              <Mascot mascot={team.mascot} className="size-12" />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{team.name}</span>
                <span className="block truncate text-sm text-muted-foreground">
                  {team.members.length > 0
                    ? team.members.join(", ")
                    : "No one has joined yet"}
                </span>
              </span>
              <Check
                aria-hidden
                className={cn(
                  "size-5 shrink-0 text-brand transition-opacity duration-fast",
                  isPicked ? "opacity-100" : "opacity-0"
                )}
              />
            </label>
          )
        })}
      </fieldset>
      {join.isError && (
        <p role="alert" className="text-sm text-destructive">
          {errorMessage(join.error)}
        </p>
      )}
      <PendingButton
        type="submit"
        size="lg"
        className="h-12 bg-brand text-base text-background hover:bg-brand/90"
        isPending={isBusy}
        pendingLabel="Joining…"
        disabled={!picked}
      >
        {picked ? `Join ${picked.name}` : "Pick a team first"}
      </PendingButton>
    </form>
  )
}
