"use client"

import { Radio, Vote } from "lucide-react"
import type { Ref } from "react"

import { Button } from "@/components/ui/button"
import type { Slide } from "@/lib/ciputra/deck"
import { cn } from "@/lib/utils"

type Props = {
  ref?: Ref<HTMLOListElement>
  slides: readonly Slide[]
  liveIndex: number
  previewIndex: number
  isSlideOnScreen: boolean
  isPending: boolean
  onPreview: (index: number) => void
  onGoLive: (index: number) => void
}

export function SlideList({
  ref,
  slides,
  liveIndex,
  previewIndex,
  isSlideOnScreen,
  isPending,
  onPreview,
  onGoLive,
}: Props) {
  return (
    <ol ref={ref} className="flex flex-col gap-1.5" aria-label="Slides">
      {slides.map((slide, index) => {
        const isLive = index === liveIndex
        const isPreviewed = index === previewIndex
        return (
          <li
            key={slide.id}
            data-live={isLive || undefined}
            className={cn(
              "flex items-center gap-1 rounded-xl border bg-card p-1 transition-[border-color,background-color] duration-fast",
              isPreviewed && "border-foreground/30",
              isLive && "border-live/50 bg-live/5"
            )}
          >
            <button
              type="button"
              aria-pressed={isPreviewed}
              onClick={() => onPreview(index)}
              className="flex min-w-0 flex-1 items-center gap-3 rounded-lg px-2 py-1.5 text-left transition-[background-color] duration-fast hover:bg-muted"
            >
              <span
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center squircle text-xs font-semibold tabular-nums",
                  isLive ? "bg-live text-white" : "bg-muted"
                )}
              >
                {index + 1}
              </span>
              <span className="min-w-0 flex-1 truncate text-sm font-medium">
                {slide.title}
              </span>
              {slide.poll && (
                <Vote
                  aria-label="Poll"
                  className="size-3.5 shrink-0 text-muted-foreground"
                />
              )}
            </button>
            {isLive ? (
              <span
                className={cn(
                  "inline-flex h-8 shrink-0 items-center gap-1 squircle px-2.5 text-xs font-semibold",
                  isSlideOnScreen
                    ? "bg-live text-white"
                    : "bg-muted text-muted-foreground"
                )}
              >
                <Radio className="size-3" /> Live
              </span>
            ) : (
              <Button
                type="button"
                size="sm"
                variant="ghost"
                disabled={isPending}
                onClick={() => onGoLive(index)}
                className="shrink-0 text-live hover:bg-live/10 hover:text-live"
              >
                Go live
              </Button>
            )}
          </li>
        )
      })}
    </ol>
  )
}
