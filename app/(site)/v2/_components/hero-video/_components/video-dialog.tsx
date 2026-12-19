"use client"

import { useLayoutEffect, useRef, useState } from "react"
import type { RefObject } from "react"
import { XIcon } from "lucide-react"

import { CoverVideo } from "@/app/_components/cover-video"
import { WorkCoverMedia } from "@/app/_components/work-cover-media"
import type { WorkItem } from "@/app/_lib/work-item"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

import {
  flipFrom,
  flipInto,
  recordFlip,
} from "../../../../(chrome)/work/[slug]/_components/case-study-hero/_lib/flip-from"
import { previewPath } from "../../../_lib/preview-path"

const FLIP_ID = "hero-video"

function GrowingVideo({
  work,
  frameRef,
  cardRef,
}: {
  work: WorkItem
  frameRef: RefObject<HTMLDivElement | null>
  cardRef: RefObject<HTMLElement | null>
}) {
  useLayoutEffect(() => {
    const frame = frameRef.current
    const card = cardRef.current
    if (!frame || !card) return
    // Flip pairs the card's recorded state with the frame through this shared id
    card.dataset.flipId = frame.dataset.flipId = FLIP_ID
    flipFrom(frame, recordFlip(card))
    return () => {
      delete card.dataset.flipId
    }
  }, [frameRef, cardRef])

  return (
    <div
      ref={frameRef}
      className="relative aspect-video overflow-hidden rounded-xl bg-black shadow-2xl ring-1 ring-white/10"
    >
      {/* the preview is already loaded, so it plays until the full video can */}
      <WorkCoverMedia
        work={{ ...work, coverVideoPath: previewPath(work.slug) }}
        sizes="92vw"
      />
      {work.coverVideoPath ? (
        <CoverVideo src={work.coverVideoPath} hasSkeleton={false} />
      ) : null}
      <DialogClose
        render={
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-3 right-3 bg-black/60 text-white hover:bg-black/80 hover:text-white"
          />
        }
        aria-label="Close video"
      >
        <XIcon aria-hidden className="size-4" />
      </DialogClose>
    </div>
  )
}

export function VideoDialog({
  work,
  isOpen,
  cardRef,
  onClosed,
}: {
  work: WorkItem
  isOpen: boolean
  cardRef: RefObject<HTMLElement | null>
  onClosed: () => void
}) {
  const frameRef = useRef<HTMLDivElement>(null)
  const [isClosing, setClosing] = useState(false)

  function finish() {
    setClosing(false)
    onClosed()
  }

  function close() {
    if (isClosing) return
    const frame = frameRef.current
    const card = cardRef.current
    if (!frame || !card) {
      finish()
      return
    }
    setClosing(true)
    flipInto(frame, card, finish)
  }

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(shouldOpen) => {
        if (!shouldOpen) close()
      }}
    >
      <DialogContent
        showCloseButton={false}
        finalFocus={cardRef}
        overlayClassName={cn(
          "bg-black/85 transition-opacity duration-slow data-closed:animate-none!",
          isClosing && "opacity-0"
        )}
        // the video grows out of its card and back, so the dialog adds no motion of its own
        className="block w-[min(92vw,90rem,calc(88dvh*16/9))] max-w-none bg-transparent p-0 ring-0 sm:max-w-none data-open:animate-none! data-closed:animate-none!"
      >
        <DialogTitle className="sr-only">{`${work.title} video`}</DialogTitle>
        <GrowingVideo work={work} frameRef={frameRef} cardRef={cardRef} />
      </DialogContent>
    </Dialog>
  )
}
