"use client"

import { useQuery } from "@tanstack/react-query"

import type { Slide } from "@/lib/ciputra/deck"
import { useTRPC } from "@/lib/trpc/client"
import { cn } from "@/lib/utils"

import { SlideStage } from "../../../_components/slide-stage"
import { LIVE_QUERY_OPTIONS } from "../../../_lib/live-query"

type Props = {
  slide: Slide
  index: number
  count: number
  showResults: boolean
  revealed: number
  className?: string
}

export function PresenterStage({
  slide,
  index,
  count,
  showResults,
  revealed,
  className,
}: Props) {
  const trpc = useTRPC()
  const hasResults = Boolean(slide.poll) && showResults
  const counts = useQuery({
    ...trpc.ciputra.presenter.pollCounts.queryOptions({ slideId: slide.id }),
    ...LIVE_QUERY_OPTIONS,
    enabled: hasResults,
  })
  const isQuiz = slide.poll?.kind === "quiz"
  const quizRound = useQuery({
    ...trpc.ciputra.presenter.quizRound.queryOptions({ slideId: slide.id }),
    ...LIVE_QUERY_OPTIONS,
    enabled: isQuiz,
  })

  return (
    <SlideStage
      key={slide.id}
      slide={slide}
      index={index}
      count={count}
      results={hasResults ? (counts.data ?? null) : null}
      revealed={revealed}
      quizRound={isQuiz ? (quizRound.data ?? null) : null}
      className={cn(
        "animate-in rounded-2xl border shadow-[0_24px_60px_-32px_var(--border)] duration-normal fade-in-0",
        className
      )}
    />
  )
}
