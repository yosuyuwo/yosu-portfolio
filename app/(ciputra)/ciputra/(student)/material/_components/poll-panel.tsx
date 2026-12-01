"use client"

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { Check } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  pollOptions,
  type PollChoice,
  type SlidePoll,
} from "@/lib/ciputra/deck"
import { useTRPC } from "@/lib/trpc/client"

import { quickNotify } from "../../../_components/quick-notification"
import { PollResultBars } from "../../../_components/poll-result-bars"
import { PollOptions } from "../../../_components/slide-view"
import { errorMessage } from "../../../_lib/errors"
import { LIVE_QUERY_OPTIONS } from "../../../_lib/live-query"

type Props = {
  slideId: string
  poll: SlidePoll
  hiddenCount: number
}

export function PollPanel({ slideId, poll, hiddenCount }: Props) {
  const trpc = useTRPC()
  const queryClient = useQueryClient()
  const pollQuery = useQuery({
    ...trpc.ciputra.poll.get.queryOptions({ slideId }),
    ...LIVE_QUERY_OPTIONS,
  })
  const vote = useMutation(
    trpc.ciputra.poll.vote.mutationOptions({
      onSuccess: () => {
        quickNotify.success("Vote submitted")
        return queryClient.invalidateQueries({
          queryKey: trpc.ciputra.poll.get.queryKey({ slideId }),
        })
      },
      onError: (error) => toast.error(errorMessage(error)),
    })
  )

  const state = pollQuery.data
  const myChoice = vote.isPending ? vote.variables.choice : state?.myChoice
  const isCompact = poll.kind === "choice" && poll.options.length > 2

  return (
    <div className="flex flex-col gap-4">
      <p className="text-lg font-medium">{poll.question}</p>
      <PollOptions
        poll={poll}
        hiddenCount={hiddenCount}
        renderAction={(choice) => {
          const isMine = myChoice === choice
          return (
            <Button
              type="button"
              size={isCompact ? "default" : "lg"}
              variant={isMine ? "default" : "outline"}
              className={isCompact ? "shrink-0" : "h-11 w-full"}
              disabled={!state?.isOpen || vote.isPending}
              aria-pressed={isMine}
              onClick={() => vote.mutate({ slideId, choice })}
            >
              {isMine && <Check />}
              {voteLabel(poll, choice, isMine)}
            </Button>
          )
        }}
      />
      {state?.counts && (
        <PollResultBars options={pollOptions(poll)} counts={state.counts} />
      )}
    </div>
  )
}

function voteLabel(
  poll: SlidePoll,
  choice: PollChoice,
  isMine: boolean
): string {
  if (poll.kind === "levels") return isMine ? "That's me" : "I'm here"
  if (poll.kind === "choice") return isMine ? "Your pick" : "Pick this"
  const letter = choice.toUpperCase()
  return isMine ? `You picked ${letter}` : `Vote ${letter}`
}
