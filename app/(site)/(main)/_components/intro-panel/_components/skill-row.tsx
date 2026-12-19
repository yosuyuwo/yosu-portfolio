"use client"

import { useEffect, useState } from "react"

import {
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel"
import { cn } from "@/lib/utils"

import { Skill } from "../../skill"
import { DRAG_ROW_INSET, DragRow } from "./drag-row"

const ROWS = 2

// filled downwards, one column at a time
function toColumns(skills: readonly string[]): string[][] {
  return Array.from({ length: Math.ceil(skills.length / ROWS) }, (_, i) =>
    skills.slice(i * ROWS, (i + 1) * ROWS)
  )
}

export function SkillRow({
  skills,
  isActive,
}: {
  skills: readonly string[]
  isActive: boolean
}) {
  const [api, setApi] = useState<CarouselApi>()

  useEffect(() => {
    if (isActive) api?.scrollTo(0, true)
  }, [api, isActive])

  return (
    <DragRow onApi={setApi}>
      <CarouselContent
        role="list"
        className={cn(DRAG_ROW_INSET, "gap-x-5 min-[90rem]:text-base")}
      >
        {toColumns(skills).map((column) => (
          <CarouselItem
            key={column[0]}
            role="presentation"
            aria-roledescription={undefined}
            className="flex basis-auto flex-col gap-y-2.5 pl-0"
          >
            {column.map((skill) => (
              <div key={skill} role="listitem">
                <Skill skill={skill} />
              </div>
            ))}
          </CarouselItem>
        ))}
      </CarouselContent>
    </DragRow>
  )
}
