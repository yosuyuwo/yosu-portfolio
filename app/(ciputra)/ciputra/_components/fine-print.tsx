"use client"

import { useState } from "react"

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"

type Props = {
  text: string
  className?: string
}

export function FinePrint({ text, className }: Props) {
  // the projector page goes fullscreen, and a popup portaled outside that element is never painted
  const [container, setContainer] = useState<HTMLElement | null>(null)

  return (
    <Popover
      onOpenChange={(open) => {
        if (!open) return
        const screen = document.fullscreenElement
        setContainer(screen instanceof HTMLElement ? screen : null)
      }}
    >
      <PopoverTrigger
        className={cn(
          "w-fit cursor-zoom-in text-left text-muted-foreground underline decoration-dotted underline-offset-[0.2em] transition-[color] duration-fast outline-none hover:text-foreground focus-visible:text-foreground data-popup-open:text-foreground",
          className
        )}
      >
        {text}
      </PopoverTrigger>
      <PopoverContent
        side="top"
        align="start"
        container={container ?? undefined}
        className="w-auto max-w-80 px-4 py-3"
      >
        <p className="text-2xl leading-tight font-semibold tracking-[-0.03em]">
          {text}
        </p>
      </PopoverContent>
    </Popover>
  )
}
