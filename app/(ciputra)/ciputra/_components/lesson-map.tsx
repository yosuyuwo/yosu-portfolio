import type { CSSProperties } from "react"

import type { MapItem } from "@/lib/ciputra/deck"
import { cn } from "@/lib/utils"

import { SLIDE_TONE_CLASS } from "../_lib/slide-tone"
import { DISPLAY } from "../_lib/swiss"

type Props = {
  items: readonly MapItem[]
  active?: number
  isStage?: boolean
}

export function LessonMap({ items, active, isStage = false }: Props) {
  const hasText = items.some((item) => item.text)
  return (
    <ol
      className={cn(
        "grid",
        isStage
          ? "gap-x-[1.6cqw]"
          : "grid-cols-1 gap-3 sm:grid-cols-[repeat(var(--map-count),minmax(0,1fr))]"
      )}
      style={
        isStage
          ? { gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }
          : ({ "--map-count": items.length } as CSSProperties)
      }
    >
      {items.map((item, index) => (
        <li
          key={item.label}
          aria-current={index === active ? "step" : undefined}
          className={cn(
            "flex flex-col justify-between",
            isStage
              ? "gap-[1.6cqw] squircle-lg p-[1.6cqw]"
              : "gap-3 squircle p-4",
            isStage && (hasText ? "min-h-[13cqw]" : "min-h-[7cqw]"),
            itemTone(index, active, item)
          )}
        >
          <span
            className={cn(
              DISPLAY,
              "leading-none",
              isStage ? "text-[2.6cqw]" : "text-xl"
            )}
          >
            {item.label}
          </span>
          {item.text && (
            <span
              className={cn(
                "leading-snug font-medium text-pretty",
                isStage ? "text-[1.5cqw]" : "text-base"
              )}
            >
              {item.text}
            </span>
          )}
        </li>
      ))}
    </ol>
  )
}

function itemTone(
  index: number,
  active: number | undefined,
  item: MapItem
): string {
  if (active === undefined)
    return cn("bg-background text-foreground", SLIDE_TONE_CLASS[item.tone])
  if (index === active) return "bg-foreground text-background"
  return "border-2 border-foreground/30 text-foreground/60"
}
