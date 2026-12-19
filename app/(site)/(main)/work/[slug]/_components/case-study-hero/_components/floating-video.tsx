"use client"

// floating cover video that tucks into the right edge, leaving a 4px sliver, grows in place to a large view, and turns into the next project's video at the page's end.

import { useEffect, useLayoutEffect, useRef, useState } from "react"
import type { PointerEvent } from "react"
import gsap from "gsap"
import { Maximize2Icon, MinusIcon, XIcon } from "lucide-react"

import { CoverVideo } from "@/app/_components/cover-video"
import { WorkCoverMedia } from "@/app/_components/work-cover-media"
import type { WorkItem } from "@/app/_lib/work-item"
import { prefersReducedMotion } from "@/app/_lib/webgl"
import { useIsMobile } from "@/hooks/use-mobile"
import { cn } from "@/lib/utils"

import { useBackdropIn } from "../_hooks/use-backdrop-enter"
import { useHoverFollow } from "../_hooks/use-hover-follow"
import { EXPAND_S, flipFrom, recordFlip } from "../_lib/flip-from"

const PEEK_PX = 4
const CLICK_SLOP_PX = 4
const RESTORE_RATIO = 0.75
const HERO_RATIO = 0.4
const LIFT_S = 0.6
const STRIP_PX = 72
const HERO_LINE_PX = 120
const LINE_BESIDE_QUERY = "(min-width: 1024px)"
// the next project counts as reached once its section's top passes 60% down the screen
const NEXT_ROOT_MARGIN = "0px 0px -40% 0px"

// shown over the hero as well, raised clear of the strip under it
type OverHero = {
  // the hero's line runs along its foot, where a narrow screen has no room beside it
  hasLineBelow: boolean
  // the lighter video the last page was playing in this very spot; the full one takes over once it opens larger
  carriedSrc?: string
}

type Drag = { startX: number; base: number; moved: boolean }

function tuckedX(el: HTMLElement): number {
  const right = parseFloat(getComputedStyle(el).right) || 0
  return el.offsetWidth + right - PEEK_PX
}

function liftOver({ hasLineBelow }: Pick<OverHero, "hasLineBelow">): number {
  const isLineInTheWay =
    hasLineBelow && !window.matchMedia(LINE_BESIDE_QUERY).matches
  return STRIP_PX + (isLineInTheWay ? HERO_LINE_PX : 0)
}

// the next project's video swaps in while its section is on screen, so a handoff arrives on the footage already playing
function useNextInView(next: WorkItem) {
  const [isAtNext, setAtNext] = useState(false)
  const [hasReachedNext, setReachedNext] = useState(false)
  useEffect(() => {
    const section = document.querySelector("[data-next-project]")
    if (!section) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        setAtNext(entry.isIntersecting)
        if (entry.isIntersecting) setReachedNext(true)
      },
      { rootMargin: NEXT_ROOT_MARGIN }
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [next.slug])
  return { isAtNext, hasReachedNext }
}

function MediaLayer({
  work,
  isShown,
  sizes,
  fullSrc,
}: {
  work: WorkItem
  isShown: boolean
  sizes: string
  fullSrc?: string
}) {
  return (
    <div
      aria-hidden={!isShown}
      className={cn(
        "absolute inset-0 transition-opacity duration-normal",
        isShown ? "opacity-100" : "opacity-0"
      )}
    >
      <WorkCoverMedia work={work} preload sizes={sizes} />
      {fullSrc ? <CoverVideo src={fullSrc} hasSkeleton={false} /> : null}
    </div>
  )
}

export function FloatingVideo({
  work,
  next,
  overHero,
}: {
  work: WorkItem
  next: WorkItem
  overHero?: OverHero
}) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const liftRef = useRef<HTMLDivElement>(null)
  const restingLiftRef = useRef(0)
  const showRef = useRef<HTMLDivElement>(null)
  const backdropRef = useRef<HTMLDivElement>(null)
  const playRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const dragRef = useRef<Drag | null>(null)
  const firstStateRef = useRef<ReturnType<typeof recordFlip> | null>(null)
  const isExpandedRef = useRef(false)
  const [isExpanded, setExpanded] = useState(false)
  const [hasExpanded, setHasExpanded] = useState(false)
  const carriedSrc = overHero?.carriedSrc
  const { isAtNext, hasReachedNext } = useNextInView(next)
  const shown = isAtNext ? next : work
  const mediaSizes = isExpanded ? "92vw" : "16rem"
  const isSmallScreen = useIsMobile()
  const [choice, setTucked] = useState<boolean | null>(null)
  const isTucked = choice ?? isSmallScreen
  const {
    cardRef,
    mediaRef,
    pillRef,
    handleEnter: handleFollowEnter,
    handleMove: handleFollowMove,
    handleLeave: handleFollowLeave,
    settle,
  } = useHoverFollow()

  function toggleExpanded(next: boolean) {
    const el = showRef.current
    if (!el) return
    settle()
    firstStateRef.current = recordFlip(el)
    isExpandedRef.current = next
    setExpanded(next)
    if (next) setHasExpanded(true)
  }

  useLayoutEffect(() => {
    const el = showRef.current
    const first = firstStateRef.current
    if (!el || !first) return
    firstStateRef.current = null
    // the flip measures where the card ends up, so the lift has to be settled first
    gsap.killTweensOf(liftRef.current)
    gsap.set(liftRef.current, { y: isExpanded ? 0 : -restingLiftRef.current })
    flipFrom(el, first)
    gsap.to(backdropRef.current, {
      autoAlpha: isExpanded ? 1 : 0,
      duration: prefersReducedMotion() ? 0 : EXPAND_S * 0.6,
      ease: "power2.out",
    })
    ;(isExpanded ? closeRef : playRef).current?.focus({ preventScroll: true })
  }, [isExpanded])

  useEffect(() => {
    if (!isExpanded) return
    const root = document.documentElement
    root.style.overflow = "hidden"
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") toggleExpanded(false)
    }
    window.addEventListener("keydown", handleKey)
    return () => {
      root.style.overflow = ""
      window.removeEventListener("keydown", handleKey)
    }
  })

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

  const isBackdropIn = useBackdropIn()
  const isShownOverHero = overHero !== undefined
  const hasLineBelow = overHero?.hasLineBelow ?? false
  const isAlreadyShownRef = useRef(overHero?.carriedSrc !== undefined)

  // the observer counts the hero's entrance clip, so it waits until the hero is fully in
  useEffect(() => {
    const el = showRef.current
    const hero = document.querySelector("[data-case-hero]")
    if (!el || !hero || !isBackdropIn) return
    const footer = document.querySelector("[data-site-footer]")
    const hiding = { byHero: true, byFooter: false }
    let isOverHero = true
    const isShownFirst = isAlreadyShownRef.current
    gsap.set(el, { autoAlpha: isShownFirst ? 1 : 0, y: isShownFirst ? 0 : 24 })

    function apply() {
      if (!el || isExpandedRef.current) return
      const isHidden = hiding.byHero || hiding.byFooter
      gsap.to(el, {
        autoAlpha: isHidden ? 0 : 1,
        y: isHidden ? 24 : 0,
        duration: prefersReducedMotion() ? 0 : 0.4,
        ease: "expo.out",
      })
    }

    function updateLift(duration: number) {
      if (!isShownOverHero) return
      restingLiftRef.current = isOverHero ? liftOver({ hasLineBelow }) : 0
      if (isExpandedRef.current) return
      gsap.to(liftRef.current, {
        y: -restingLiftRef.current,
        duration: prefersReducedMotion() ? 0 : duration,
        ease: "expo.out",
        overwrite: true,
      })
    }
    updateLift(0)

    const observer = new IntersectionObserver(
      ([entry]) => {
        isOverHero = entry.intersectionRatio > HERO_RATIO
        hiding.byHero = isOverHero && !isShownOverHero
        updateLift(LIFT_S)
        apply()
      },
      { threshold: [0, HERO_RATIO, 1] }
    )
    observer.observe(hero)

    // hidden once the footer has risen past the card's middle
    let frame = 0
    function checkFooter() {
      frame = 0
      if (!el || !footer) return
      const card = el.getBoundingClientRect()
      const isInFooter =
        footer.getBoundingClientRect().top < card.top + card.height / 2
      if (isInFooter === hiding.byFooter) return
      hiding.byFooter = isInFooter
      apply()
    }
    function handleScroll() {
      if (!frame) frame = requestAnimationFrame(checkFooter)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    function handleResize() {
      updateLift(0)
      handleScroll()
    }
    window.addEventListener("resize", handleResize)
    checkFooter()

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", handleResize)
    }
  }, [isBackdropIn, isShownOverHero, hasLineBelow])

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
    <>
      <div
        ref={backdropRef}
        aria-hidden
        onClick={() => toggleExpanded(false)}
        className="invisible fixed inset-0 z-50 bg-black/85 opacity-0"
      />
      <div
        ref={wrapRef}
        className={cn(
          "fixed",
          isExpanded
            ? "pointer-events-none inset-0 z-50 flex items-center justify-center"
            : "right-4 bottom-4 z-40 w-40 md:right-6 md:bottom-6 md:w-64"
        )}
      >
        <div ref={liftRef}>
          <div
            ref={showRef}
            {...(isExpanded
              ? {
                  role: "dialog",
                  "aria-modal": true,
                  "aria-label": `${shown.title} video`,
                }
              : {})}
            className={cn(
              "invisible relative opacity-0",
              isExpanded &&
                "pointer-events-auto w-[min(92vw,90rem,calc(88dvh*16/9))]"
            )}
          >
            <div ref={cardRef}>
              <button
                ref={playRef}
                type="button"
                onClick={() => toggleExpanded(!isExpanded)}
                onPointerEnter={handleFollowEnter}
                onPointerMove={(event) => handleFollowMove(event, isExpanded)}
                onPointerLeave={handleFollowLeave}
                tabIndex={isTucked ? -1 : 0}
                aria-label={
                  isExpanded ? "Shrink the video" : "Play the video larger"
                }
                className={cn(
                  "group relative block aspect-video w-full overflow-hidden squircle-lg bg-black shadow-2xl ring-1 ring-white/10",
                  isExpanded && "cursor-zoom-out"
                )}
              >
                <div ref={mediaRef} className="absolute inset-0">
                  <MediaLayer
                    work={
                      carriedSrc
                        ? { ...work, coverVideoPath: carriedSrc }
                        : work
                    }
                    isShown={!isAtNext}
                    sizes={mediaSizes}
                    fullSrc={
                      carriedSrc && hasExpanded
                        ? work.coverVideoPath
                        : undefined
                    }
                  />
                  {hasReachedNext ? (
                    <MediaLayer
                      work={next}
                      isShown={isAtNext}
                      sizes={mediaSizes}
                    />
                  ) : null}
                </div>
                {/* stays mounted while expanded: the follow tweens are bound to this node */}
                <span
                  ref={pillRef}
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute top-0 left-0 flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 squircle bg-black/70 px-2.5 py-1.5 text-xs whitespace-nowrap text-white opacity-0 backdrop-blur-sm transition-opacity duration-fast",
                    isExpanded ? "invisible" : "group-hover:opacity-100"
                  )}
                >
                  <Maximize2Icon className="size-3" />
                  Expand
                </span>
              </button>
            </div>

            {isExpanded ? (
              <button
                ref={closeRef}
                type="button"
                onClick={() => toggleExpanded(false)}
                aria-label="Close video"
                title="Close video"
                className="absolute top-3 right-3 flex size-9 items-center justify-center squircle bg-black/60 text-white transition-colors duration-fast hover:bg-black/80"
              >
                <XIcon className="size-4" />
              </button>
            ) : null}

            {isTucked || isExpanded ? null : (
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
                  if (event.key === "Enter" || event.key === " ")
                    setTucked(false)
                }}
                className={cn(
                  "absolute inset-y-0 -left-4 w-[calc(1rem+4px)] cursor-grab touch-none active:cursor-grabbing",
                  "focus-visible:outline-2 focus-visible:outline-brand"
                )}
              />
            ) : null}
          </div>
        </div>
      </div>
    </>
  )
}
