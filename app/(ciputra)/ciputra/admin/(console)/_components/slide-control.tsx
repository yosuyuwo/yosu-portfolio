"use client"

import { ChevronLeft, ChevronRight, LocateFixed } from "lucide-react"
import { useRef, useState, type ReactNode } from "react"

import { Button } from "@/components/ui/button"
import {
  pollOptions,
  slideStepCount,
  type DeckPosition,
  type Slide,
} from "@/lib/ciputra/deck"

import { useDeckStepper } from "../_hooks/use-deck-stepper"
import { ConsoleTabs } from "./console-tabs"
import { PollControl } from "./poll-control"
import type { TimerState } from "../../../_components/timer-badge"
import { PresenterStage } from "./presenter-stage"
import { TimerOverlay } from "./projector-canvas"
import { SlideList } from "./slide-list"
import { SlideNotes } from "./slide-notes"

const STEP_KEYS = new Set(["ArrowLeft", "ArrowRight", "PageUp", "PageDown"])

type Props = {
  projector: ReactNode
  timerTab: ReactNode
  timer: TimerState
  serverNow: string
  slides: readonly Slide[]
  live: DeckPosition
  isSlideOnScreen: boolean
  polls: Record<string, { showResults: boolean }>
}

export function SlideControl({
  projector,
  timerTab,
  timer,
  serverNow,
  slides,
  live,
  isSlideOnScreen,
  polls,
}: Props) {
  const [previewIndex, setPreviewIndex] = useState<number | null>(null)
  const listRef = useRef<HTMLOListElement>(null)
  const deck = useDeckStepper({
    slides,
    live,
    onKey: (event) => {
      if (STEP_KEYS.has(event.key)) setPreviewIndex(null)
    },
  })
  const { position, steps } = deck
  const shownIndex = previewIndex ?? position.slideIndex
  const isPreviewing = shownIndex !== position.slideIndex
  const shown = slides[shownIndex]
  if (!shown) return null
  const poll = polls[shown.id] ?? { showResults: false }
  const shownStep = isPreviewing
    ? slideStepCount(shown) - 1
    : position.slideStep

  const goLive = (index: number) => {
    setPreviewIndex(null)
    deck.moveTo({ slideIndex: index, slideStep: 0 })
  }
  const jumpToLive = () => {
    setPreviewIndex(null)
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    listRef.current?.querySelector("[data-live]")?.scrollIntoView({
      block: "center",
      behavior: reduceMotion ? "auto" : "smooth",
    })
  }
  const step = (direction: 1 | -1) => {
    setPreviewIndex(null)
    deck.step(direction)
  }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_26rem]">
      <div className="flex min-w-0 flex-col gap-4 lg:sticky lg:top-36 lg:max-h-[calc(100svh-10rem)]">
        <div className="flex shrink-0 flex-col gap-3">
          {isPreviewing && (
            <div className="flex min-h-9 items-center justify-between gap-3">
              <p className="text-sm text-muted-foreground">
                Previewing slide {shownIndex + 1}. The projector is still on
                slide {position.slideIndex + 1}.
              </p>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setPreviewIndex(null)}
                >
                  Back to live
                </Button>
                <Button
                  type="button"
                  disabled={deck.isPending}
                  onClick={() => goLive(shownIndex)}
                  className="bg-live text-white hover:bg-live/90"
                >
                  Go live
                </Button>
              </div>
            </div>
          )}
          <TimerOverlay
            timer={isPreviewing ? null : timer}
            serverNow={serverNow}
          >
            <PresenterStage
              slide={shown}
              index={shownIndex}
              count={slides.length}
              showResults={poll.showResults}
              revealed={shownStep + 1}
            />
          </TimerOverlay>
        </div>

        <div className="min-h-0 overflow-y-auto overscroll-contain">
          <SlideNotes key={shown.id} slide={shown} />
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <ConsoleTabs label="Slides" projector={projector} timer={timerTab}>
          {shown.poll && (
            <PollControl
              slideId={shown.id}
              showResults={poll.showResults}
              options={pollOptions(shown.poll)}
            />
          )}
          <SlideList
            ref={listRef}
            slides={slides}
            liveIndex={position.slideIndex}
            previewIndex={shownIndex}
            isSlideOnScreen={isSlideOnScreen}
            isPending={deck.isPending}
            onPreview={(index) =>
              setPreviewIndex(index === position.slideIndex ? null : index)
            }
            onGoLive={goLive}
          />
          <div className="sticky bottom-0 z-10 -mt-3 bg-[linear-gradient(to_top,var(--background)_1rem,transparent)] pt-6 pb-4">
            <div className="flex flex-col gap-3 squircle-lg border bg-card p-4 shadow-lg">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm text-muted-foreground tabular-nums">
                  Slide{" "}
                  <span className="text-lg font-semibold text-foreground">
                    {position.slideIndex + 1}
                  </span>{" "}
                  of {slides.length}
                  {steps > 1 && (
                    <span className="ml-2">
                      · Card{" "}
                      <span className="font-semibold text-foreground">
                        {position.slideStep + 1}
                      </span>{" "}
                      of {steps}
                    </span>
                  )}
                </p>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={jumpToLive}
                  className="shrink-0 text-live hover:bg-live/10 hover:text-live"
                >
                  <LocateFixed /> Jump to live slide
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  type="button"
                  size="lg"
                  variant="outline"
                  disabled={deck.isFirst}
                  onClick={() => step(-1)}
                >
                  <ChevronLeft /> Previous
                </Button>
                <Button
                  type="button"
                  size="lg"
                  className="bg-brand text-background hover:bg-brand/90"
                  disabled={deck.isLast}
                  onClick={() => step(1)}
                >
                  Next <ChevronRight />
                </Button>
              </div>
            </div>
          </div>
        </ConsoleTabs>
      </div>
    </div>
  )
}
