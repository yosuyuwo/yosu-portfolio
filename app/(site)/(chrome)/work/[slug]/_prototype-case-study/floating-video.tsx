"use client"

// PROTOTYPE: floating cover video that tucks into the right edge, leaving a 4px sliver.

import { useEffect, useRef, useState } from "react"
import type { PointerEvent } from "react"
import gsap from "gsap"
import { Maximize2Icon, MinusIcon } from "lucide-react"

import { WorkCoverMedia } from "@/app/_components/work-cover-media"
import type { WorkItem } from "@/app/_lib/work-item"
import { useIsMobile } from "@/hooks/use-mobile"
import { cn } from "@/lib/utils"

const PEEK_PX = 4
const CLICK_SLOP_PX = 4
const RESTORE_RATIO = 0.75
const HERO_HIDE_RATIO = 0.4
const MAGNET_PX = 10
const PAN_PX = 8

type Drag = { startX: number; base: number; moved: boolean }

type Follow = {
  cardX: gsap.QuickToFunc
  cardY: gsap.QuickToFunc
  mediaX: gsap.QuickToFunc
  mediaY: gsap.QuickToFunc
  pillX: gsap.QuickToFunc
  pillY: gsap.QuickToFunc
}

// the card leans toward the cursor, the footage pans the other way, and the expand pill rides under the pointer
function useHoverFollow() {
  const cardRef = useRef<HTMLDivElement>(null)
  const mediaRef = useRef<HTMLDivElement>(null)
  const pillRef = useRef<HTMLSpanElement>(null)
  const followRef = useRef<Follow | null>(null)

  useEffect(() => {
    const card = cardRef.current
    const media = mediaRef.current
    const pill = pillRef.current
    if (!card || !media || !pill) return
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference) and (hover: hover)", () => {
      const ease = { duration: 0.6, ease: "expo.out" }
      gsap.set(media, { scale: 1.08 })
      followRef.current = {
        cardX: gsap.quickTo(card, "x", ease),
        cardY: gsap.quickTo(card, "y", ease),
        mediaX: gsap.quickTo(media, "x", ease),
        mediaY: gsap.quickTo(media, "y", ease),
        pillX: gsap.quickTo(pill, "x", { duration: 0.35, ease: "power3.out" }),
        pillY: gsap.quickTo(pill, "y", { duration: 0.35, ease: "power3.out" }),
      }
      return () => {
        followRef.current = null
      }
    })
    return () => mm.revert()
  }, [])

  function handleMove(event: PointerEvent<HTMLElement>) {
    const follow = followRef.current
    if (!follow || event.pointerType !== "mouse") return
    const rect = event.currentTarget.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    follow.cardX(px * MAGNET_PX)
    follow.cardY(py * MAGNET_PX)
    follow.mediaX(-px * PAN_PX * 2)
    follow.mediaY(-py * PAN_PX * 2)
    follow.pillX(event.clientX - rect.left)
    follow.pillY(event.clientY - rect.top)
  }

  function handleLeave() {
    const follow = followRef.current
    if (!follow) return
    follow.cardX(0)
    follow.cardY(0)
    follow.mediaX(0)
    follow.mediaY(0)
  }

  return { cardRef, mediaRef, pillRef, handleMove, handleLeave }
}

function tuckedX(el: HTMLElement): number {
  const right = parseFloat(getComputedStyle(el).right) || 0
  return el.offsetWidth + right - PEEK_PX
}

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

export function FloatingVideo({
  work,
  onOpen,
}: {
  work: WorkItem
  onOpen: () => void
}) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const showRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef<Drag | null>(null)
  const isSmallScreen = useIsMobile()
  const [choice, setTucked] = useState<boolean | null>(null)
  const isTucked = choice ?? isSmallScreen
  const {
    cardRef,
    mediaRef,
    pillRef,
    handleMove: handleFollowMove,
    handleLeave: handleFollowLeave,
  } = useHoverFollow()

  function slideTo(x: number) {
    const el = wrapRef.current
    if (!el) return
    gsap.to(el, {
      x,
      duration: prefersReducedMotion() ? 0 : 0.55,
      ease: "expo.out",
    })
  }

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    slideTo(isTucked ? tuckedX(el) : 0)
  }, [isTucked])

  useEffect(() => {
    const el = showRef.current
    const hero = document.querySelector("[data-case-hero]")
    if (!el || !hero) return
    gsap.set(el, { autoAlpha: 0, y: 24 })
    const observer = new IntersectionObserver(
      ([entry]) => {
        const isHeroMostlyVisible = entry.intersectionRatio > HERO_HIDE_RATIO
        gsap.to(el, {
          autoAlpha: isHeroMostlyVisible ? 0 : 1,
          y: isHeroMostlyVisible ? 24 : 0,
          duration: prefersReducedMotion() ? 0 : 0.4,
          ease: "expo.out",
        })
      },
      { threshold: [0, HERO_HIDE_RATIO, 1] }
    )
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  function handlePointerDown(event: PointerEvent<HTMLButtonElement>) {
    const el = wrapRef.current
    if (!el) return
    event.currentTarget.setPointerCapture(event.pointerId)
    gsap.killTweensOf(el)
    dragRef.current = {
      startX: event.clientX,
      base: Number(gsap.getProperty(el, "x")),
      moved: false,
    }
  }

  function handlePointerMove(event: PointerEvent<HTMLButtonElement>) {
    const drag = dragRef.current
    const el = wrapRef.current
    if (!drag || !el) return
    const dx = event.clientX - drag.startX
    if (Math.abs(dx) > CLICK_SLOP_PX) drag.moved = true
    const x = Math.min(tuckedX(el), Math.max(0, drag.base + dx))
    gsap.set(el, { x })
  }

  function handlePointerUp() {
    const drag = dragRef.current
    const el = wrapRef.current
    dragRef.current = null
    if (!drag || !el) return
    const shouldRestore =
      !drag.moved ||
      Number(gsap.getProperty(el, "x")) < tuckedX(el) * RESTORE_RATIO
    if (shouldRestore && isTucked) setTucked(false)
    else slideTo(tuckedX(el))
  }

  return (
    <div
      ref={wrapRef}
      className="fixed right-4 bottom-4 z-40 w-40 md:right-6 md:bottom-6 md:w-64"
    >
      <div ref={showRef} className="relative">
        <div ref={cardRef}>
          <button
            type="button"
            onClick={onOpen}
            onPointerMove={handleFollowMove}
            onPointerLeave={handleFollowLeave}
            tabIndex={isTucked ? -1 : 0}
            aria-label="Play the video larger"
            className="group relative block aspect-video w-full overflow-hidden squircle-lg bg-black shadow-2xl ring-1 ring-white/10"
          >
            <div ref={mediaRef} className="absolute inset-0">
              <WorkCoverMedia work={work} preload sizes="16rem" />
            </div>
            <span
              ref={pillRef}
              aria-hidden
              className="pointer-events-none absolute top-0 left-0 flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 squircle bg-black/70 px-2.5 py-1.5 text-xs whitespace-nowrap text-white opacity-0 backdrop-blur-sm transition-opacity duration-fast group-hover:opacity-100"
              style={{ left: 0, top: 0 }}
            >
              <Maximize2Icon className="size-3" />
              Expand
            </span>
          </button>
        </div>

        {isTucked ? null : (
          <button
            type="button"
            onClick={() => setTucked(true)}
            aria-label="Minimize video"
            title="Minimize video"
            className="absolute top-2 right-2 flex size-7 items-center justify-center squircle bg-black/60 text-white transition-colors duration-fast hover:bg-black/80"
          >
            <MinusIcon className="size-3.5" />
          </button>
        )}

        {isTucked ? (
          <button
            type="button"
            aria-label="Show video"
            title="Show video"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") setTucked(false)
            }}
            className={cn(
              "absolute inset-y-0 -left-4 w-[calc(1rem+4px)] cursor-grab touch-none active:cursor-grabbing",
              "focus-visible:outline-2 focus-visible:outline-brand"
            )}
          />
        ) : null}
      </div>
    </div>
  )
}
