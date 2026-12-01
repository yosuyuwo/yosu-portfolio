"use client"

import { useQuery } from "@tanstack/react-query"

import { Skeleton } from "@/components/ui/skeleton"
import { useTRPC } from "@/lib/trpc/client"

import { LIVE_QUERY_OPTIONS } from "../../../_lib/live-query"
import { SubmissionCard } from "./submission-card"

export function PitchingSubmission({ teamId }: { teamId: string | null }) {
  const trpc = useTRPC()
  const submissions = useQuery({
    ...trpc.ciputra.judging.submissions.queryOptions(),
    ...LIVE_QUERY_OPTIONS,
    enabled: Boolean(teamId),
  })

  if (!teamId) {
    return (
      <p className="rounded-2xl border border-dashed p-6 text-sm text-muted-foreground">
        Pick the team that&apos;s pitching; its submission shows here.
      </p>
    )
  }
  if (!submissions.data) return <Skeleton className="h-64 rounded-2xl" />
  const entry = submissions.data.find((item) => item.team.id === teamId)
  return entry ? <SubmissionCard entry={entry} /> : null
}
