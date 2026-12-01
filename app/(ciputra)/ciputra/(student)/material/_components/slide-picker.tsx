"use client"

import { Lock } from "lucide-react"
import { useState, type ReactNode } from "react"

import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import type { StudentSlide } from "@/lib/ciputra/deck"
import { cn } from "@/lib/utils"

import { LiveTag, slideTitle } from "./slide-meta"

type Props = {
  slides: readonly StudentSlide[]
  index: number
  furthest: number
  liveIndex: number | null
  onPick: (index: number) => void
  children: ReactNode
}

export function SlidePicker({
  slides,
  index,
  furthest,
  liveIndex,
  onPick,
  children,
}: Props) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger className="flex h-11 w-full min-w-0 items-center gap-2.5 squircle px-3 text-left transition-[background-color] duration-fast outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring data-[popup-open]:bg-muted md:w-auto md:flex-1">
        {children}
      </PopoverTrigger>
      <PopoverContent
        side="top"
        align="start"
        sideOffset={10}
        className="w-[min(24rem,calc(100vw-2rem))] gap-1 squircle-around-2 p-2"
      >
        <ol className="flex max-h-[60dvh] flex-col gap-0.5 overflow-y-auto">
          {slides.map((slide, position) => {
            const isCurrent = position === index
            const isLocked = position > furthest
            return (
              <li key={slide.id}>
                <Button
                  type="button"
                  variant="ghost"
                  disabled={isLocked}
                  aria-current={isCurrent ? "step" : undefined}
                  onClick={() => {
                    onPick(position)
                    setIsOpen(false)
                  }}
                  className="h-auto w-full justify-start gap-3 squircle px-3 py-2.5 text-left font-normal aria-[current=step]:bg-brand/12"
                >
                  <span
                    className={cn(
                      "w-5 shrink-0 text-right text-muted-foreground tabular-nums",
                      isCurrent && "font-semibold text-foreground"
                    )}
                  >
                    {position + 1}
                  </span>
                  <span
                    className={cn(
                      "min-w-0 flex-1 truncate",
                      isCurrent && "font-medium"
                    )}
                  >
                    {slideTitle(slide)}
                  </span>
                  {position === liveIndex && <LiveTag />}
                  {isLocked && (
                    <Lock className="size-3.5 shrink-0 text-muted-foreground" />
                  )}
                </Button>
              </li>
            )
          })}
        </ol>
      </PopoverContent>
    </Popover>
  )
}
