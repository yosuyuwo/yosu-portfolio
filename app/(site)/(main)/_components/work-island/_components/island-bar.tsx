"use client"

// desktop island: every work by name; pointing at one opens its preview below.

import {
  useRef,
  useState,
  type MouseEvent,
  type FocusEvent,
  type PointerEvent,
  type ReactNode,
  type RefObject,
} from "react"

import { CarouselItem } from "@/components/ui/carousel"
import { cn } from "@/lib/utils"

import type { IslandWork } from "../../../_lib/island-work"
import { CurrentMarker } from "./current-marker"
import type { MoveLens } from "./liquid-glass"
import { WorkCarousel } from "./work-carousel"
import { WorkPreviews } from "./work-previews"

const REOPEN_DISTANCE_PX = 24
const RECENT_COUNT = 3

const ITEM_CLASS =
  "relative flex h-9 items-center squircle px-3 text-sm whitespace-nowrap transition-colors duration-fast outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-inset"

export function IslandBar({
  works,
  currentSlug,
  before,
  after,
  moveLensRef,
  isOpen,
  onOpenChange: setOpen,
}: {
  works: readonly IslandWork[]
  currentSlug: string | null
  before: ReactNode
  after: ReactNode
  moveLensRef: RefObject<MoveLens | null>
  // the whole island closes the preview, so moving on to the handle keeps it
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
}) {
  // kept after closing so the panel doesn't empty while it folds away
  const [recentSlugs, setRecentSlugs] = useState<readonly string[]>([])
  const [canSlide, setCanSlide] = useState(false)

  function show(work: IslandWork) {
    if (isOpen && work.slug === recentSlugs[0]) return
    setCanSlide(isOpen)
    setRecentSlugs((slugs) =>
      [work.slug, ...slugs.filter((slug) => slug !== work.slug)].slice(
        0,
        RECENT_COUNT
      )
    )
    setOpen(true)
  }

  // a click recentres the row under a resting pointer, which must not open the next work's preview
  const clickedAtRef = useRef<{ x: number; y: number } | null>(null)

  function handlePointerMove(event: PointerEvent, work: IslandWork) {
    const clicked = clickedAtRef.current
    if (event.buttons !== 0) return
    if (
      clicked &&
      Math.hypot(event.clientX - clicked.x, event.clientY - clicked.y) <
        REOPEN_DISTANCE_PX
    )
      return
    clickedAtRef.current = null
    show(work)
  }

  function handleClick(event: MouseEvent) {
    clickedAtRef.current = { x: event.clientX, y: event.clientY }
    setOpen(false)
  }

  function handleBlur(event: FocusEvent<HTMLElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
  }

  return (
    <div
      onBlur={handleBlur}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false)
      }}
      className="p-1.5 max-lg:hidden"
    >
      <div className="flex items-center gap-1">
        {before}
        <nav aria-label="Works">
          <WorkCarousel
            currentIndex={works.findIndex((work) => work.slug === currentSlug)}
            className="w-96"
          >
            {(api) => (
              <>
                <CurrentMarker
                  currentSlug={currentSlug}
                  api={api}
                  moveLensRef={moveLensRef}
                />
                {works.map((work) => {
                  const isCurrent = work.slug === currentSlug
                  return (
                    <CarouselItem
                      key={work.slug}
                      role="listitem"
                      aria-roledescription={undefined}
                      className="basis-auto pl-0"
                    >
                      <a
                        href={work.href}
                        draggable={false}
                        aria-label={work.title}
                        aria-current={isCurrent ? "location" : undefined}
                        onPointerMove={(event) =>
                          handlePointerMove(event, work)
                        }
                        onFocus={(event) => {
                          if (event.currentTarget.matches(":focus-visible"))
                            show(work)
                        }}
                        onClick={handleClick}
                        className={cn(
                          ITEM_CLASS,
                          isCurrent ? "text-foreground" : "text-foreground/75"
                        )}
                      >
                        {work.shortTitle}
                      </a>
                    </CarouselItem>
                  )
                })}
              </>
            )}
          </WorkCarousel>
        </nav>
        {after}
      </div>

      <div
        inert={!isOpen}
        onClick={() => setOpen(false)}
        className={cn(
          "grid transition-[grid-template-rows,opacity] ease-out-expo",
          isOpen
            ? "grid-rows-[1fr] opacity-100 duration-slow"
            : "grid-rows-[0fr] opacity-0 duration-fast"
        )}
      >
        {/* w-0 min-w-full: the bar sets the island's width, never the preview */}
        <div className="w-0 min-w-full overflow-hidden">
          <div className="pt-1.5">
            <WorkPreviews
              works={works}
              recentSlugs={recentSlugs}
              canSlide={canSlide}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
