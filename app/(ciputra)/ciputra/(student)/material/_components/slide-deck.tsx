"use client"

import { useQuery } from "@tanstack/react-query"
import { Lock } from "lucide-react"
import { useEffect, useState } from "react"

import { Skeleton } from "@/components/ui/skeleton"
import { clampSlideIndex, type StudentSlide } from "@/lib/ciputra/deck"
import { useTRPC } from "@/lib/trpc/client"

import { LIVE_QUERY_OPTIONS } from "../../../_lib/live-query"
import { useSlideTransition } from "../_hooks/use-slide-transition"
import { DeckControls } from "./deck-controls"
import { SlideCanvas } from "./slide-canvas"

export function SlideDeck() {
  const trpc = useTRPC()
  const state = useQuery({
    ...trpc.ciputra.session.state.queryOptions(),
    ...LIVE_QUERY_OPTIONS,
  })
  const deck = useQuery({
    ...trpc.ciputra.session.deck.queryOptions(),
    ...LIVE_QUERY_OPTIONS,
  })

  if (!deck.data || !state.data) return <DeckSkeleton />

  return (
    <DeckPlayer
      slides={deck.data}
      presenterIndex={state.data.slideIndex}
      isLivePhase={state.data.phase === "slides"}
    />
  )
}

function lastOpenIndex(slides: readonly StudentSlide[]): number {
  return slides.findLastIndex((slide) => slide.status === "open")
}

function isTyping(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    (target instanceof HTMLElement && target.isContentEditable)
  )
}

type PlayerProps = {
  slides: readonly StudentSlide[]
  presenterIndex: number
  isLivePhase: boolean
}

function DeckPlayer({ slides, presenterIndex, isLivePhase }: PlayerProps) {
  const [chosenIndex, setChosenIndex] = useState<number | null>(null)
  const [seenPresenterIndex, setSeenPresenterIndex] = useState(presenterIndex)

  // When the presenter catches up to the slide a student picked, they follow again.
  if (seenPresenterIndex !== presenterIndex) {
    setSeenPresenterIndex(presenterIndex)
    if (chosenIndex === presenterIndex) setChosenIndex(null)
  }

  const furthest = Math.max(lastOpenIndex(slides), 0)
  const index = Math.min(
    clampSlideIndex(chosenIndex ?? presenterIndex, slides.length),
    furthest
  )
  const slideRef = useSlideTransition(index)
  const liveIndex = isLivePhase ? presenterIndex : null

  function goTo(next: number) {
    if (next < 0 || next > furthest) return
    setChosenIndex(isLivePhase && next === presenterIndex ? null : next)
  }

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (isTyping(event.target)) return
      if (event.key === "ArrowRight") goTo(index + 1)
      if (event.key === "ArrowLeft") goTo(index - 1)
    }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  })

  const slide = slides[index]
  return (
    <div className="flex flex-1 flex-col">
      <div className="flex flex-1 flex-col">
        <div
          ref={slideRef}
          className="flex flex-1 flex-col justify-center pt-6 pb-10 md:pt-10 md:pb-14"
        >
          {slide?.status === "open" ? (
            <SlideCanvas key={slide.id} slide={slide} />
          ) : (
            <LockedSlide />
          )}
        </div>
      </div>
      <DeckControls
        slides={slides}
        index={index}
        furthest={furthest}
        liveIndex={liveIndex}
        onGoTo={goTo}
      />
    </div>
  )
}

function LockedSlide() {
  return (
    <div className="flex max-w-xl flex-col gap-4 border-t-2 border-foreground pt-3">
      <Lock className="size-6 text-muted-foreground" />
      <h2 className="text-5xl leading-none font-semibold tracking-[-0.05em]">
        Not yet!
      </h2>
      <p className="text-sm text-muted-foreground">
        This slide opens when Yosua gets here.
      </p>
    </div>
  )
}

export function DeckSkeleton() {
  return (
    <div className="flex flex-1 flex-col justify-center gap-4" aria-busy>
      <Skeleton className="h-14 w-3/4" />
      <Skeleton className="h-6 w-full max-w-2xl" />
      <Skeleton className="h-6 w-5/6 max-w-xl" />
    </div>
  )
}
