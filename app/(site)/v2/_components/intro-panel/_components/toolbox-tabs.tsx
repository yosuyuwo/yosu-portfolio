"use client"

// the toolbox one group at a time: it moves on by itself, and waits while pointed at or focused.

import { useEffect, useState } from "react"
import type { FocusEvent } from "react"

import { prefersReducedMotion } from "@/app/_lib/webgl"
import { CarouselContent, type CarouselApi } from "@/components/ui/carousel"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SKILL_GROUPS } from "@/lib/site-content"
import { cn } from "@/lib/utils"

import { useAutoAdvance } from "../_hooks/use-auto-advance"
import { DRAG_ROW_INSET, DragRow } from "./drag-row"
import { SkillRow } from "./skill-row"

export function ToolboxTabs() {
  const [index, setIndex] = useState(0)
  const [tabsApi, setTabsApi] = useState<CarouselApi>()
  const { rootRef, barRef, setIsHeld, restart } = useAutoAdvance(index, () =>
    setIndex((current) => (current + 1) % SKILL_GROUPS.length)
  )

  useEffect(() => {
    tabsApi?.scrollTo(index, prefersReducedMotion())
  }, [tabsApi, index])

  // a click or tap focuses its tab too, which must not hold the rotation after the pointer has gone
  function handleFocus({ target }: FocusEvent) {
    if (target.matches(":focus-visible")) setIsHeld(true)
  }

  function handleBlur({ currentTarget, relatedTarget }: FocusEvent) {
    if (!currentTarget.contains(relatedTarget)) setIsHeld(false)
  }

  return (
    <Tabs
      ref={rootRef}
      value={index}
      onValueChange={setIndex}
      onPointerEnter={() => setIsHeld(true)}
      onPointerLeave={() => setIsHeld(false)}
      // a row just dragged gets its full time to be read
      onPointerUp={restart}
      onFocus={handleFocus}
      onBlur={handleBlur}
      className="gap-4 lg:gap-5"
    >
      <DragRow align="center" onApi={setTabsApi}>
        <TabsList
          variant="line"
          aria-label="Toolbox"
          render={<CarouselContent />}
          className={cn(
            DRAG_ROW_INSET,
            "flex w-auto justify-start gap-x-5 p-0 group-data-horizontal/tabs:h-auto"
          )}
        >
          {SKILL_GROUPS.map((group, i) => (
            <TabsTrigger
              key={group.id}
              value={i}
              className="h-9 flex-none rounded-sm px-0 font-normal transition-colors duration-fast after:hidden focus-visible:ring-inset"
            >
              {group.name}
              {i === index ? (
                <span
                  ref={barRef}
                  aria-hidden
                  className="absolute inset-x-0 bottom-0.5 h-px origin-left bg-foreground"
                />
              ) : null}
            </TabsTrigger>
          ))}
        </TabsList>
      </DragRow>
      {/* every group shares one cell, so the panel keeps the tallest one's height */}
      <div className="grid">
        {SKILL_GROUPS.map((group, i) => (
          <TabsContent
            key={group.id}
            value={i}
            keepMounted
            render={(props) => <div {...props} hidden={false} />}
            className={cn(
              "col-start-1 row-start-1 min-w-0 transition-[opacity,visibility] duration-slow ease-in-out motion-reduce:transition-none",
              i !== index && "invisible opacity-0"
            )}
          >
            <SkillRow skills={group.skills} isActive={i === index} />
          </TabsContent>
        ))}
      </div>
    </Tabs>
  )
}
