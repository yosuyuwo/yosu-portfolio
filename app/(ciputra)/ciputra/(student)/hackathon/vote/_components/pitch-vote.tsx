"use client"

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { Check, Hourglass } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"

import { Skeleton } from "@/components/ui/skeleton"
import { type PeerAspect, type PeerRatings } from "@/lib/ciputra/champion"
import { useTRPC } from "@/lib/trpc/client"

import { Mascot } from "../../../../_components/mascot"
import { PendingButton } from "../../../../_components/pending-button"
import { PageHeader } from "@/app/(ciputra)/ciputra/_components/page-header"
import { useChampionCopy } from "@/app/(ciputra)/ciputra/_hooks/use-champion-copy"
import { errorMessage } from "../../../../_lib/errors"
import { LIVE_QUERY_OPTIONS } from "../../../../_lib/live-query"
import { RatingRow } from "./rating-row"

type Ratings = Record<PeerAspect, number | null>

type BallotProps = {
  teamId: string
  saved: PeerRatings | null
}

const EMPTY: Ratings = { idea: null, moodboard: null, pitch: null }

function toVote(ratings: Ratings): PeerRatings | null {
  const { idea, moodboard, pitch } = ratings
  if (idea === null || moodboard === null || pitch === null) return null
  return { idea, moodboard, pitch }
}

function Ballot({ teamId, saved }: BallotProps) {
  const trpc = useTRPC()
  const queryClient = useQueryClient()
  const [ratings, setRatings] = useState<Ratings>(saved ?? EMPTY)
  const { peerAspects } = useChampionCopy()
  const vote = useMutation(
    trpc.ciputra.pitch.vote.mutationOptions({
      onSuccess: () => {
        toast.success(
          "Vote saved. You can change it until the next team starts."
        )
        void queryClient.invalidateQueries({
          queryKey: trpc.ciputra.pitch.current.queryKey(),
        })
      },
      onError: (error) => toast.error(errorMessage(error)),
    })
  )
  const complete = toVote(ratings)
  const isUnchanged =
    saved !== null &&
    peerAspects.every((aspect) => saved[aspect.id] === ratings[aspect.id])

  return (
    <div className="flex flex-col gap-7">
      {peerAspects.map((aspect) => (
        <RatingRow
          key={aspect.id}
          label={aspect.label}
          hint={aspect.hint}
          value={ratings[aspect.id]}
          isDisabled={vote.isPending}
          onChange={(value) =>
            setRatings((current) => ({ ...current, [aspect.id]: value }))
          }
        />
      ))}
      <PendingButton
        type="button"
        size="lg"
        className="h-12 text-base"
        disabled={!complete || isUnchanged}
        isPending={vote.isPending}
        pendingLabel="Sending…"
        onClick={() => {
          if (complete) vote.mutate({ teamId, ...complete })
        }}
      >
        {isUnchanged ? (
          <>
            <Check /> Vote saved
          </>
        ) : saved ? (
          "Update my vote"
        ) : (
          "Send my vote"
        )}
      </PendingButton>
      <p className="text-center text-xs text-muted-foreground">
        Scores stay secret until the reveal.
      </p>
    </div>
  )
}

export function PitchVote() {
  const trpc = useTRPC()
  const current = useQuery({
    ...trpc.ciputra.pitch.current.queryOptions(),
    ...LIVE_QUERY_OPTIONS,
  })

  if (current.isPending) return <VoteSkeleton />
  if (!current.data) return <p role="alert">{errorMessage(current.error)}</p>

  const data = current.data
  if (data.status === "waiting") {
    return (
      <div className="flex flex-col gap-6">
        <PageHeader
          title="Vote"
          description="Rate each team while they pitch. You can't rate your own team."
        />
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed p-10 text-center">
          <Hourglass className="size-6 text-muted-foreground" />
          <h2 className="font-serif text-2xl font-normal tracking-[-0.025em]">
            No one is pitching yet
          </h2>
          <p className="max-w-xs text-sm text-muted-foreground">
            This page switches to the team on stage as soon as Yosua starts
            their pitch.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 md:grid-cols-[18rem_minmax(0,1fr)] lg:grid-cols-[24rem_minmax(0,1fr)] lg:gap-12">
      <header className="flex items-center gap-4 rounded-2xl bg-primary p-5 text-primary-foreground md:sticky md:top-20">
        <Mascot mascot={data.team.mascot} className="size-16" />
        <div className="min-w-0">
          <p className="text-sm opacity-80">Now pitching</p>
          <h1 className="truncate font-serif text-3xl font-normal tracking-[-0.025em]">
            {data.team.name}
          </h1>
          {data.companyName && (
            <p className="truncate text-sm opacity-90">
              {data.companyName}
              {data.targetCountry && ` · ${data.targetCountry}`}
            </p>
          )}
        </div>
      </header>
      {data.isOwnTeam ? (
        <div className="rounded-2xl border bg-card p-6 text-center">
          <p className="font-serif text-2xl font-normal tracking-[-0.025em]">
            This is your team. Good luck!
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            You can&apos;t vote for your own team. Cheer them on instead.
          </p>
        </div>
      ) : (
        <Ballot key={data.team.id} teamId={data.team.id} saved={data.myVote} />
      )}
    </div>
  )
}

export function VoteSkeleton() {
  return <Skeleton className="h-80 w-full rounded-2xl" aria-busy />
}
