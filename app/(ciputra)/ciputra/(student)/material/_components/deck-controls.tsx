"use client"

import NumberFlow from "@number-flow/react"
import { ChevronLeft, ChevronRight, ChevronUp, Radio } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import type { StudentSlide } from "@/lib/ciputra/deck"
import { cn } from "@/lib/utils"

import { LiveTag, slideTitle } from "./slide-meta"
import { SlidePicker } from "./slide-picker"

const BUTTON_CLASS = "h-11 min-w-0 flex-1 squircle md:flex-none md:px-4"

type Props = {
  slides: readonly StudentSlide[]
  index: number
  furthest: number
  liveIndex: number | null
  onGoTo: (index: number) => void
}

export function DeckControls({
  slides,
  index,
  furthest,
  liveIndex,
  onGoTo,
}: Props) {
  const isLive = liveIndex === index
  const isAway = liveIndex !== null && !isLive
  return (
    <nav
      aria-label="Slides"
      className="sticky bottom-[calc(var(--bottom-nav)+1rem+env(safe-area-inset-bottom))] z-20 -mb-8 flex flex-col gap-1 squircle-around-2 bg-background/90 p-2 shadow-lg ring-1 ring-border backdrop-blur md:bottom-4 md:flex-row md:items-center"
    >
      <SlidePicker
        slides={slides}
        index={index}
        furthest={furthest}
        liveIndex={liveIndex}
        onPick={onGoTo}
      >
        <span className="shrink-0 text-sm font-semibold tabular-nums">
          <NumberFlow value={index + 1} /> / {slides.length}
        </span>
        <Separator orientation="vertical" className="my-3" />
        {isLive && <LiveTag />}
        <span className="min-w-0 truncate text-sm text-muted-foreground">
          {slideTitle(slides[index])}
        </span>
        <ChevronUp className="ml-auto size-4 shrink-0 text-muted-foreground" />
      </SlidePicker>

      <Separator
        orientation="vertical"
        className="mx-1 my-2 hidden self-stretch md:block"
      />
      <div className="flex items-stretch gap-1 md:shrink-0">
        {isAway && (
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={() => onGoTo(liveIndex)}
            className={cn(
              "tap-scale order-2 border-live/40 text-live hover:bg-live/10 hover:text-live md:order-none",
              BUTTON_CLASS
            )}
          >
            <Radio /> <span className="sm:hidden">Live</span>
            <span className="hidden sm:inline">Back to live</span>
          </Button>
        )}
        <Button
          type="button"
          variant="ghost"
          size="lg"
          disabled={index <= 0}
          onClick={() => onGoTo(index - 1)}
          className={cn("order-1 md:order-none", BUTTON_CLASS)}
        >
          <ChevronLeft /> Back
        </Button>
        <Button
          type="button"
          size="lg"
          disabled={index >= furthest}
          onClick={() => onGoTo(index + 1)}
          className={cn(
            BUTTON_CLASS,
            "order-3 bg-brand text-background hover:bg-brand/90 md:order-none"
          )}
        >
          Next <ChevronRight />
        </Button>
      </div>
    </nav>
  )
}
