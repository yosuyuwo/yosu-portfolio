"use client"

// island below lg: names the work being read; opens into a list with a moving preview beside each work.

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type TransitionEvent,
} from "react"
import { ChevronDownIcon } from "lucide-react"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { cn } from "@/lib/utils"

import type { IslandWork } from "../../../_lib/island-work"
import { PreviewMedia } from "./preview-media"

function useDismiss(isOpen: boolean, onDismiss: () => void) {
  const rootRef = useRef<HTMLDivElement>(null)
  const dismissRef = useRef(onDismiss)
  useEffect(() => {
    dismissRef.current = onDismiss
  })

  useEffect(() => {
    if (!isOpen) return
    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) dismissRef.current()
    }
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") dismissRef.current()
    }
    window.addEventListener("pointerdown", handlePointerDown)
    window.addEventListener("keydown", handleKey)
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown)
      window.removeEventListener("keydown", handleKey)
    }
  }, [isOpen])

  return rootRef
}

export function IslandMenu({
  works,
  currentSlug,
  before,
  after,
}: {
  works: readonly IslandWork[]
  currentSlug: string | null
  before: ReactNode
  after: ReactNode
}) {
  const [isOpen, setOpen] = useState(false)
  const [hasOpened, setOpened] = useState(false)
  const rootRef = useDismiss(isOpen, () => handleOpenChange(false))

  function handleOpenChange(open: boolean) {
    setOpen(open)
    if (!open) setOpened(false)
  }

  // the previews start playing once the list has finished growing, so the opening stays smooth
  function handleTransitionEnd(event: TransitionEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget && isOpen) setOpened(true)
  }
  const current = works.find((work) => work.slug === currentSlug)

  return (
    <Collapsible
      ref={rootRef}
      open={isOpen}
      onOpenChange={handleOpenChange}
      className="w-[min(calc(100vw-1.5rem),26rem)] p-1.5 lg:hidden"
    >
      <div className="flex items-center gap-1">
        {before}
        <CollapsibleTrigger className="group flex h-10 min-w-0 flex-1 items-center justify-between gap-2 squircle px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-brand">
          <span className="truncate">{current?.title ?? "Works"}</span>
          <ChevronDownIcon
            aria-hidden
            className="size-4 shrink-0 text-muted-foreground transition-transform duration-normal ease-out-expo group-data-panel-open:rotate-180"
          />
        </CollapsibleTrigger>
        {after}
      </div>
      <CollapsibleContent
        onTransitionEnd={handleTransitionEnd}
        className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-normal ease-out-expo data-ending-style:h-0 data-ending-style:duration-fast data-starting-style:h-0"
      >
        <ul
          data-lenis-prevent
          className="max-h-[calc(100svh-6rem)] overflow-y-auto overscroll-contain pt-1.5"
        >
          {works.map((work) => {
            const isCurrent = work.slug === currentSlug
            return (
              <li key={work.slug}>
                <a
                  href={work.href}
                  aria-current={isCurrent ? "location" : undefined}
                  onClick={() => handleOpenChange(false)}
                  className={cn(
                    "flex items-center gap-3.5 squircle p-1.5 text-[15px] leading-snug outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-inset",
                    isCurrent && "bg-muted"
                  )}
                >
                  <PreviewMedia
                    work={work}
                    sizes="7rem"
                    isStill={!hasOpened}
                    className="w-28"
                  />
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <span>{work.title}</span>
                    <span className="text-[13px] text-foreground/75">
                      {work.meta}
                    </span>
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      </CollapsibleContent>
    </Collapsible>
  )
}
