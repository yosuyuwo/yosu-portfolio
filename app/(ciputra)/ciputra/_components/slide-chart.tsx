"use client"

import type { ChartBar } from "@/lib/ciputra/deck"
import { cn } from "@/lib/utils"

import { FILL_DELAY, FILL_STAGGER, useBarFill } from "../_hooks/use-bar-fill"
import { CountUp } from "./count-up"

type Props = {
  title: string
  bars: readonly ChartBar[]
  source: string
  isStage?: boolean
}

const barDelay = (index: number) => FILL_DELAY + index * FILL_STAGGER

const widthOf = (value: number) => `${Math.min(Math.max(value, 0), 100)}%`

export function SlideChart({ title, bars, source, isStage = false }: Props) {
  const ref = useBarFill<HTMLElement>()
  if (isStage) return <StageChart title={title} bars={bars} source={source} />
  return (
    <figure ref={ref} className="flex flex-col gap-3">
      <figcaption className="text-sm font-medium text-pretty text-muted-foreground">
        {title}
      </figcaption>
      <dl className="flex flex-col gap-3">
        {bars.map((bar, index) => (
          <div key={bar.label} className="flex flex-col gap-1">
            <div className="flex justify-between text-sm">
              <dt
                className={
                  bar.isHighlight ? "font-semibold" : "text-muted-foreground"
                }
              >
                {bar.label}
              </dt>
              <dd className="font-semibold tabular-nums">
                <CountUp value={bar.value} delay={barDelay(index)} />%
              </dd>
            </div>
            <dd className="h-3 bg-foreground/6">
              <span
                data-bar-fill
                className={cn(
                  "block h-full",
                  bar.isHighlight ? "bg-brand" : "bg-foreground"
                )}
                style={{ width: widthOf(bar.value) }}
              />
            </dd>
          </div>
        ))}
      </dl>
      <p className="text-xs text-muted-foreground">{source}</p>
    </figure>
  )
}

function StageChart({ title, bars, source }: Omit<Props, "isStage">) {
  const ref = useBarFill<HTMLElement>()
  return (
    <figure ref={ref} className="flex flex-col gap-[1.2cqw]">
      <figcaption className="text-[1.5cqw] leading-snug font-medium text-pretty text-muted-foreground">
        {title}
      </figcaption>
      <dl className="flex flex-col gap-[1cqw]">
        {bars.map((bar, index) => (
          <div key={bar.label} className="flex flex-col gap-[0.4cqw]">
            <div className="flex justify-between text-[1.4cqw]">
              <dt
                className={
                  bar.isHighlight ? "font-semibold" : "text-muted-foreground"
                }
              >
                {bar.label}
              </dt>
              <dd className="font-semibold tabular-nums">
                <CountUp value={bar.value} delay={barDelay(index)} />%
              </dd>
            </div>
            <dd className="h-[1.6cqw] bg-foreground/6">
              <span
                data-bar-fill
                className={cn(
                  "block h-full",
                  bar.isHighlight ? "bg-brand" : "bg-foreground"
                )}
                style={{ width: widthOf(bar.value) }}
              />
            </dd>
          </div>
        ))}
      </dl>
      <p className="text-[1.05cqw] text-muted-foreground">{source}</p>
    </figure>
  )
}
