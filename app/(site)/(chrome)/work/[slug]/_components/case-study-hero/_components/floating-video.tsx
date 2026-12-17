"use client"

// floating cover video that tucks into the right edge, leaving a 4px sliver, grows in place to a large view, and turns into the next project's video at the page's end.

import { useEffect, useLayoutEffect, useRef, useState } from "react"
import type { PointerEvent } from "react"
import gsap from "gsap"
import { Maximize2Icon, MinusIcon, XIcon } from "lucide-react"

import { WorkCoverMedia } from "@/app/_components/work-cover-media"
import type { WorkItem } from "@/app/_lib/work-item"
import { useIsMobile } from "@/hooks/use-mobile"
import { cn } from "@/lib/utils"

import { useBackdropIn } from "../_hooks/use-backdrop-enter"

const PEEK_PX = 4
const CLICK_SLOP_PX = 4
const RESTORE_RATIO = 0.75
const HERO_HIDE_RATIO = 0.4
const MAGNET_PX = 10
const PAN_PX = 8
const EXPAND_S = 0.7
// the next project counts as reached once its section's top passes 60% down the screen
const NEXT_ROOT_MARGIN = "0px 0px -40% 0px"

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

  // the pill jumps to the pointer on entry instead of sliding in from the corner
  function handleEnter(event: PointerEvent<HTMLElement>) {
    const follow = followRef.current
    if (!follow || event.pointerType !== "mouse") return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    follow.pillX(x, x)
    follow.pillY(y, y)
  }

  function handleMove(event: PointerEvent<HTMLElement>, isPaused: boolean) {
    const follow = followRef.current
    if (!follow || isPaused || event.pointerType !== "mouse") return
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

  function settle() {
    gsap.killTweensOf([cardRef.current, mediaRef.current])
    gsap.set([cardRef.current, mediaRef.current], { x: 0, y: 0 })
  }

  return {
    cardRef,
    mediaRef,
    pillRef,
    handleEnter,
    handleMove,
    handleLeave,
    settle,
  }
}

// FLIP: the card is laid out at its new size, then scaled back from where it was
function flipFrom(el: HTMLElement, first: DOMRect) {
  const last = el.getBoundingClientRect()
  gsap.fromTo(
    el,
    {
      x: first.left - last.left,
      y: first.top - last.top,
      scaleX: first.width / last.width,
      scaleY: first.height / last.height,
      transformOrigin: "0 0",
    },
    {
      x: 0,
      y: 0,
      scaleX: 1,
      scaleY: 1,
      duration: prefersReducedMotion() ? 0 : EXPAND_S,
      ease: "expo.inOut",
    }
  )
}

function tuckedX(el: HTMLElement): number {
  const right = parseFloat(getComputedStyle(el).right) || 0
  return el.offsetWidth + right - PEEK_PX
}

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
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
}: {
  work: WorkItem
  isShown: boolean
  sizes: string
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
    </div>
  )
}

export function FloatingVideo({
  work,
  next,
}: {
  work: WorkItem
  next: WorkItem
}) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const showRef = useRef<HTMLDivElement>(null)
  const backdropRef = useRef<HTMLDivElement>(null)
  const playRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const dragRef = useRef<Drag | null>(null)
  const firstRectRef = useRef<DOMRect | null>(null)
  const isExpandedRef = useRef(false)
  const [isExpanded, setExpanded] = useState(false)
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
    firstRectRef.current = el.getBoundingClientRect()
    isExpandedRef.current = next
    setExpanded(next)
  }

  useLayoutEffect(() => {
    const el = showRef.current
    const first = firstRectRef.current
    if (!el || !first) return
    firstRectRef.current = null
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

  // the observer counts the hero's entrance clip, so it waits until the hero is fully in
  useEffect(() => {
    const el = showRef.current
    const hero = document.querySelector("[data-case-hero]")
    if (!el || !hero || !isBackdropIn) return
    const footer = document.querySelector("[data-site-footer]")
    const hiding = { byHero: true, byFooter: false }
    gsap.set(el, { autoAlpha: 0, y: 24 })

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

    const observer = new IntersectionObserver(
      ([entry]) => {
        hiding.byHero = entry.intersectionRatio > HERO_HIDE_RATIO
        apply()
      },
      { threshold: [0, HERO_HIDE_RATIO, 1] }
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
    window.addEventListener("resize", handleScroll)
    checkFooter()

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", handleScroll)
    }
  }, [isBackdropIn])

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
                  work={work}
                  isShown={!isAtNext}
                  sizes={mediaSizes}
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
    </>
  )
}
