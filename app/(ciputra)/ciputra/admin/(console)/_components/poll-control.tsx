"use client"

import { useMutation, useQuery } from "@tanstack/react-query"

import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import type { PollOptionSummary } from "@/lib/ciputra/deck"
import { useTRPC } from "@/lib/trpc/client"

import { PollResultBars } from "../../../_components/poll-result-bars"
import { LIVE_QUERY_OPTIONS } from "../../../_lib/live-query"
import { usePresenterRefresh } from "../_hooks/use-presenter-action"

type Props = {
  slideId: string
  showResults: boolean
  options: readonly PollOptionSummary[]
}

export function PollControl({ slideId, showResults, options }: Props) {
  const trpc = useTRPC()
  const counts = useQuery({
    ...trpc.ciputra.presenter.pollCounts.queryOptions({ slideId }),
    ...LIVE_QUERY_OPTIONS,
  })
  const setPoll = useMutation(
    trpc.ciputra.presenter.setPoll.mutationOptions(usePresenterRefresh())
  )

  return (
    <div className="flex flex-col gap-4 rounded-2xl border bg-card p-4">
      <div className="flex items-center gap-3">
        <Switch
          id="poll-results"
          checked={
            setPoll.isPending ? setPoll.variables.showResults : showResults
          }
          disabled={setPoll.isPending}
          onCheckedChange={(checked) =>
            setPoll.mutate({ slideId, showResults: checked })
          }
        />
        <Label htmlFor="poll-results">Show results to students</Label>
      </div>
      {counts.data && <PollResultBars options={options} counts={counts.data} />}
    </div>
  )
}
