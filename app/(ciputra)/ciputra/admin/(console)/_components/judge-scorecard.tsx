"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { Check } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"

import { Spinner } from "@/components/ui/spinner"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  JUDGE_ASPECTS,
  JUDGE_VOTE_WEIGHT,
  RATING_MAX,
  RATING_MIN,
  type JudgeRatings,
} from "@/lib/ciputra/champion"
import { useTRPC } from "@/lib/trpc/client"

import { quickNotify } from "../../../_components/quick-notification"
import { useChampionCopy } from "../../../_hooks/use-champion-copy"
import { errorMessage } from "../../../_lib/errors"

type Aspect = {
  id: (typeof JUDGE_ASPECTS)[number]["id"]
  label: string
  hint: string
}
type Draft = Record<Aspect["id"], number | null>

const POINTS = Array.from(
  { length: RATING_MAX - RATING_MIN + 1 },
  (_, index) => RATING_MIN + index
)

const EMPTY: Draft = {
  idea: null,
  moodboard: null,
  pitch: null,
  efficiency: null,
  insight: null,
  accuracy: null,
}

function toRatings(draft: Draft): JudgeRatings | null {
  const entries = JUDGE_ASPECTS.map((aspect) => [aspect.id, draft[aspect.id]])
  if (entries.some(([, value]) => value === null)) return null
  return Object.fromEntries(entries) as JudgeRatings
}

function AspectRow({
  aspect,
  value,
  onPick,
}: {
  aspect: Aspect
  value: number | null
  onPick: (value: number) => void
}) {
  return (
    <fieldset className="flex flex-col gap-1.5">
      <legend className="text-sm">
        <span className="font-medium">{aspect.label}</span>
        <span className="text-muted-foreground"> · {aspect.hint}</span>
      </legend>
      <ToggleGroup
        aria-label={aspect.label}
        value={value === null ? [] : [String(value)]}
        onValueChange={(next) => {
          const [picked] = next
          if (picked !== undefined) onPick(Number(picked))
        }}
        spacing={2}
        className="grid w-full grid-cols-5"
      >
        {POINTS.map((points) => (
          <ToggleGroupItem
            key={points}
            value={String(points)}
            aria-label={`${aspect.label}: ${points} of ${RATING_MAX}`}
            variant="outline"
            className="h-10 w-full font-semibold tabular-nums data-[pressed]:border-primary data-[pressed]:bg-primary data-[pressed]:text-primary-foreground"
          >
            {points}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </fieldset>
  )
}

type Props = {
  teamId: string
  saved: JudgeRatings | null
}

export function JudgeScorecard({ teamId, saved }: Props) {
  const trpc = useTRPC()
  const queryClient = useQueryClient()
  const [draft, setDraft] = useState<Draft>(saved ?? EMPTY)
  const { peerAspects, promptAspects } = useChampionCopy()
  const save = useMutation(
    trpc.ciputra.judging.score.mutationOptions({
      onSuccess: () => {
        quickNotify.success("Score saved", { id: `score-${teamId}` })
        return queryClient.invalidateQueries({
          queryKey: trpc.ciputra.judging.submissions.queryKey(),
        })
      },
      onError: (error) => toast.error(errorMessage(error)),
    })
  )

  const pick = (id: Aspect["id"], value: number) => {
    const next = { ...draft, [id]: value }
    setDraft(next)
    const ratings = toRatings(next)
    if (ratings) save.mutate({ teamId, ...ratings })
  }

  const missing = JUDGE_ASPECTS.filter((aspect) => draft[aspect.id] === null)
  const status =
    missing.length > 0
      ? `Rate ${missing.length} more to save`
      : save.isPending
        ? "Saving…"
        : "Saved"

  return (
    <section className="flex flex-col gap-5 rounded-xl border p-4">
      <header className="flex items-baseline justify-between gap-3">
        <h3 className="font-serif text-xl font-normal tracking-[-0.025em]">
          Your scores
        </h3>
        <p className="inline-flex items-center gap-1 text-sm text-muted-foreground">
          {missing.length === 0 && !save.isPending && (
            <Check className="size-3.5" />
          )}
          {save.isPending && <Spinner className="size-3.5" />}
          {status}
        </p>
      </header>
      <div className="flex flex-col gap-3">
        <p className="text-xs text-muted-foreground">
          Same as the classmates&apos; ballot. Yours counts as{" "}
          {JUDGE_VOTE_WEIGHT} votes.
        </p>
        {peerAspects.map((aspect) => (
          <AspectRow
            key={aspect.id}
            aspect={aspect}
            value={draft[aspect.id]}
            onPick={(value) => pick(aspect.id, value)}
          />
        ))}
      </div>
      <div className="flex flex-col gap-3 border-t pt-4">
        <p className="text-xs text-muted-foreground">
          Prompt, judges only. Read the best prompt and the chat links.
        </p>
        {promptAspects.map((aspect) => (
          <AspectRow
            key={aspect.id}
            aspect={aspect}
            value={draft[aspect.id]}
            onPick={(value) => pick(aspect.id, value)}
          />
        ))}
      </div>
    </section>
  )
}
