"use client"

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { Check, X } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import type { Accent, QuizPoll, QuizQuestion } from "@/lib/ciputra/deck"
import { useTRPC } from "@/lib/trpc/client"
import { cn } from "@/lib/utils"

import { quickNotify } from "../../../_components/quick-notification"
import { quizLetter, quizTileColor } from "../../../_lib/accent"
import { errorMessage } from "../../../_lib/errors"
import { LIVE_QUERY_OPTIONS } from "../../../_lib/live-query"

type Props = {
  slideId: string
  poll: QuizPoll
  slideAccent: Accent | null
}

type TileState = "idle" | "picked" | "dimmed" | "correct" | "wrong"

type QuestionState = {
  choice: string | null
  answeredBy: string | null
  points: number | null
  answer: string | null
  reasons: Record<string, string> | null
}

const EMPTY_QUESTION: QuestionState = {
  choice: null,
  answeredBy: null,
  points: null,
  answer: null,
  reasons: null,
}

export function QuizPanel({ slideId, poll, slideAccent }: Props) {
  const trpc = useTRPC()
  const queryClient = useQueryClient()
  const pollQuery = useQuery({
    ...trpc.ciputra.poll.get.queryOptions({ slideId }),
    ...LIVE_QUERY_OPTIONS,
  })
  const answer = useMutation(
    trpc.ciputra.poll.vote.mutationOptions({
      onSuccess: () => quickNotify.success("Answer submitted"),
      onSettled: () =>
        queryClient.invalidateQueries({
          queryKey: trpc.ciputra.poll.get.queryKey({ slideId }),
        }),
      onError: (error) => toast.error(errorMessage(error)),
    })
  )

  const state = pollQuery.data
  const isOpen = Boolean(state?.isOpen)
  const isRevealed = Boolean(state?.showResults)
  const questionState = (id: string): QuestionState =>
    state?.quiz?.questions[id] ?? EMPTY_QUESTION
  const pendingChoice = (questionId: string): string | null =>
    answer.isPending && answer.variables.questionId === questionId
      ? answer.variables.choice
      : null
  const hasSeveral = poll.questions.length > 1
  const answeredCount = poll.questions.filter(
    (question) => questionState(question.id).choice !== null
  ).length

  return (
    <div className="flex flex-col gap-8">
      {poll.questions.map((question, index) => (
        <QuestionTiles
          key={question.id}
          question={question}
          number={hasSeveral ? index + 1 : null}
          state={questionState(question.id)}
          pendingChoice={pendingChoice(question.id)}
          canAnswer={isOpen && !isRevealed && !answer.isPending}
          slideAccent={slideAccent}
          onPick={(choice) =>
            answer.mutate({ slideId, questionId: question.id, choice })
          }
        />
      ))}
      <p
        className="text-sm leading-snug text-muted-foreground"
        aria-live="polite"
      >
        {statusMessage({
          isOpen,
          isRevealed,
          answered: answeredCount,
          total: poll.questions.length,
        })}
      </p>
    </div>
  )
}

function QuestionTiles({
  question,
  number,
  state,
  pendingChoice,
  canAnswer,
  slideAccent,
  onPick,
}: {
  question: QuizQuestion
  number: number | null
  state: QuestionState
  pendingChoice: string | null
  canAnswer: boolean
  slideAccent: Accent | null
  onPick: (choice: string) => void
}) {
  const picked = state.choice ?? pendingChoice
  const tileState = (id: string): TileState => {
    if (state.answer) {
      if (id === state.answer) return "correct"
      return id === state.choice ? "wrong" : "dimmed"
    }
    if (!picked) return "idle"
    return id === picked ? "picked" : "dimmed"
  }
  const message = questionMessage(state)

  return (
    <section className="flex flex-col gap-3">
      {number !== null && (
        <h3 className="text-base leading-snug font-semibold">
          {number}. {question.question}
        </h3>
      )}
      <ol className="grid grid-cols-2 gap-3">
        {question.options.map((option, index) => {
          const tile = tileState(option.id)
          const reason = state.reasons?.[option.id]
          return (
            <li key={option.id}>
              <Button
                type="button"
                variant="ghost"
                disabled={!canAnswer || picked !== null}
                aria-pressed={tile === "picked"}
                onClick={() => onPick(option.id)}
                className={cn(
                  "h-auto min-h-20 w-full flex-col items-stretch justify-center gap-2 squircle-lg bg-foreground/[0.04] p-4 text-left whitespace-normal transition-[opacity,background-color] duration-normal hover:bg-foreground/[0.08] disabled:opacity-100",
                  tile === "dimmed" && "opacity-40 disabled:opacity-40",
                  tile === "picked" && "bg-foreground/[0.12]",
                  tile === "correct" && "bg-foreground/[0.12]"
                )}
              >
                <span className="flex w-full items-center gap-3">
                  <span
                    className="flex size-8 shrink-0 items-center justify-center rounded-md text-base font-semibold text-white"
                    style={{
                      backgroundColor: quizTileColor(index, slideAccent),
                    }}
                  >
                    {quizLetter(index)}
                  </span>
                  <span className="flex-1 text-base leading-snug font-semibold tracking-[-0.02em] text-balance md:text-lg">
                    {option.label}
                  </span>
                  {tile === "correct" && <Check aria-label="Benar" />}
                  {tile === "wrong" && (
                    <X aria-label="Salah" className="text-destructive" />
                  )}
                  {tile === "picked" && <Check aria-label="Your pick" />}
                </span>
                {reason && (
                  <span className="text-sm leading-snug font-normal text-muted-foreground">
                    {reason}
                  </span>
                )}
              </Button>
            </li>
          )
        })}
      </ol>
      {message && (
        <p className="text-sm leading-snug text-muted-foreground">{message}</p>
      )}
    </section>
  )
}

function questionMessage(state: QuestionState): string | null {
  if (state.answer) {
    if (!state.choice) return "Your team didn't answer this one."
    return state.points
      ? `+${state.points} points for your team.`
      : "No points this time."
  }
  if (state.choice) return `Locked in by ${state.answeredBy || "your team"}.`
  return null
}

function statusMessage({
  isOpen,
  isRevealed,
  answered,
  total,
}: {
  isOpen: boolean
  isRevealed: boolean
  answered: number
  total: number
}): string {
  if (isRevealed) return "The answers are out."
  if (!isOpen) return "Opens when this slide is on the projector."
  if (answered === total) return "Your team is done. Wait for the answers."
  if (total > 1) {
    return `${answered} of ${total} answered. Any teammate can take any question, and the first tap counts. Faster means more points.`
  }
  return "One answer per team, and the fastest member's answer counts. Faster means more points."
}
