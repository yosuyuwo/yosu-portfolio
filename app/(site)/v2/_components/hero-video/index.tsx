"use client"

// the work's video in its hero's bottom corner: a light preview that plays while the hero is on screen, and opens larger with the full one.

import { Suspense, useRef, useState } from "react"
import { Maximize2Icon } from "lucide-react"

import { WorkCoverMedia } from "@/app/_components/work-cover-media"
import type { WorkItem } from "@/app/_lib/work-item"
import { cn } from "@/lib/utils"

import { useHoverFollow } from "../../../(chrome)/work/[slug]/_components/case-study-hero/_hooks/use-hover-follow"
import { LazyVideoDialog } from "../../_lib/lazy-panels"
import { previewPath } from "../../_lib/preview-path"

export function HeroVideo({
  work,
  isActive,
  hasLineBelow,
}: {
  work: WorkItem
  isActive: boolean
  // the hero's line runs along its foot, where a narrow screen has no room beside it
  hasLineBelow: boolean
}) {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [isOpen, setOpen] = useState(false)
  const [hasBeenActive, setHasBeenActive] = useState(isActive)
  if (isActive && !hasBeenActive) setHasBeenActive(true)
  const {
    cardRef,
    mediaRef,
    pillRef,
    handleEnter,
    handleMove,
    handleLeave,
    settle,
  } = useHoverFollow()

  function open() {
    settle()
    setOpen(true)
  }

  return (
    <div
      data-hero-video
      className={cn(
        "absolute right-4 z-20 w-36 transition-[opacity,translate] motion-reduce:transition-none md:right-6 md:w-64",
        hasLineBelow
          ? "bottom-32 md:bottom-36 lg:bottom-6"
          : "bottom-4 md:bottom-6",
        isActive
          ? "delay-300 duration-slow ease-out-expo"
          : "translate-y-6 opacity-0 duration-fast ease-in",
        isOpen && "invisible"
      )}
    >
      <div ref={cardRef}>
        <button
          ref={buttonRef}
          type="button"
          onClick={open}
          onPointerEnter={handleEnter}
          onPointerMove={(event) => handleMove(event, isOpen)}
          onPointerLeave={handleLeave}
          aria-label={`Play the ${work.title} video larger`}
          // a plain radius: a hardware-decoded video ignores a squircle clip
          className="group relative block aspect-video w-full cursor-pointer overflow-hidden rounded-xl bg-black shadow-2xl ring-1 ring-white/15 outline-none focus-visible:ring-3 focus-visible:ring-ring"
        >
          <span ref={mediaRef} className="absolute inset-0 block">
            {hasBeenActive ? (
              <WorkCoverMedia
                work={{ ...work, coverVideoPath: previewPath(work.slug) }}
                sizes="16rem"
              />
            ) : null}
          </span>
          <span
            ref={pillRef}
            aria-hidden
            className="pointer-events-none absolute top-0 left-0 flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 squircle bg-black/70 px-2.5 py-1.5 text-xs whitespace-nowrap text-white opacity-0 backdrop-blur-sm transition-opacity duration-fast group-hover:opacity-100 [@media(hover:none)]:hidden"
          >
            <Maximize2Icon className="size-3" />
            Expand
          </span>
          <span
            aria-hidden
            className="absolute right-1.5 bottom-1.5 hidden size-6 items-center justify-center squircle bg-black/60 text-white [@media(hover:none)]:flex"
          >
            <Maximize2Icon className="size-3" />
          </span>
        </button>
      </div>
      {/* mounted ahead of the click, so the card never waits on the code that grows it */}
      {hasBeenActive ? (
        <Suspense fallback={null}>
          <LazyVideoDialog
            work={work}
            isOpen={isOpen}
            cardRef={buttonRef}
            onClosed={() => setOpen(false)}
          />
        </Suspense>
      ) : null}
    </div>
  )
}
