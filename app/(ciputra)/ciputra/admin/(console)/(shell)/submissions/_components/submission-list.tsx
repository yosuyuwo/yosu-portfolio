"use client"

import { useQuery } from "@tanstack/react-query"

import { Skeleton } from "@/components/ui/skeleton"
import { useTRPC } from "@/lib/trpc/client"

import { LIVE_QUERY_OPTIONS } from "../../../../../_lib/live-query"
import { SubmissionCard } from "../../../_components/submission-card"

export function SubmissionList() {
  const trpc = useTRPC()
  const submissions = useQuery({
    ...trpc.ciputra.judging.submissions.queryOptions(),
    ...LIVE_QUERY_OPTIONS,
  })

  if (submissions.isPending)
    return <Skeleton className="h-96 w-full rounded-2xl" />

  return (
    <ul className="flex flex-col gap-6">
      {(submissions.data ?? []).map((entry) => (
        <li key={entry.team.id}>
          <SubmissionCard entry={entry} />
        </li>
      ))}
    </ul>
  )
}
