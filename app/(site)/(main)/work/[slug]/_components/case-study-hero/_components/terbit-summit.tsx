"use client"

// Terbit's hero, after its landing page's ending: "Terbit" rising behind the summit's mountains like the sun it is named for, first as its entrance and then with the scroll.

import { useEffect, useLayoutEffect, useRef } from "react"
import type { CSSProperties, RefObject } from "react"
import Image from "next/image"
import gsap from "gsap"

import { prefersReducedMotion } from "@/app/_lib/webgl"

import { useHeroEnter } from "../_hooks/use-hero-enter"
import { PlainHeroLine } from "./hero-line"

const PAINTING = {
  back: "/works/terbit/hero-summit.webp",
  front: "/works/terbit/hero-summit-front.webp",
  width: 1536,
  height: 1024,
}
const SKY = "#4f8bca"
// the face from Fontshare's own stylesheet, which would hold back the first paint while it loads
const STARDOM_FACE = `@font-face{font-family:Stardom;src:url(https://cdn.fontshare.com/wf/55LJGATMQKPK2BTD7N2IXUHALPWNZDNS/GHNSWJKY6KQGQZNHIGVGKP3PVRORBVBW/NPPNOUBFWCNOP7IJUAHBBDRSDI2ZAE7F.woff2) format("woff2");font-weight:400;font-style:normal;font-display:swap}`
const SUNK_PCT = 45
const WORD_FADE = "linear-gradient(to bottom, #000 50%, transparent 98%)"

// the canvas grows past the hero's height so the ground always reaches the bottom edge
// the front ridge peaks about 47% up the painting; the word tucks a quarter of its size behind it at any width
const WORD_PLACE = {
  "--word-size": "min(33cqw, 30vw)",
  "--word-bottom": "calc(47% - var(--word-size) * 0.26)",
} as CSSProperties

const FRAME = {
  "--cw": "max(100cqw, 48rem, 160cqh)",
  "--ch": `calc(var(--cw) * ${PAINTING.height / PAINTING.width})`,
  top: "calc(58% - var(--ch) * 0.6)",
} as CSSProperties

// a canvas's tooth: fine grey noise laid over the painting in overlay, where mid grey changes nothing
const GRAIN = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220"><filter id="g" x="0" y="0" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch"/><feColorMatrix values="0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0 0 0 0 1"/><feComponentTransfer><feFuncR type="linear" slope="2.4" intercept="-0.7"/><feFuncG type="linear" slope="2.4" intercept="-0.7"/><feFuncB type="linear" slope="2.4" intercept="-0.7"/></feComponentTransfer></filter><rect width="100%" height="100%" filter="url(#g)"/></svg>'
)}")`

// the word rises as the teaser scrolls in and sinks as the page hero scrolls off, so a handoff lands with it already up
function useWordScroll(isPage: boolean, isEnabled: boolean) {
  const wordRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const word = wordRef.current
    const hero = word?.closest("[data-hero-block]")
    if (!word || !hero || !isEnabled) return
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const scrollTrigger = isPage
        ? { trigger: hero, start: "top top", end: "bottom top", scrub: true }
        : { trigger: hero, start: "top bottom", end: "top top", scrub: true }
      gsap.fromTo(
        word,
        { yPercent: isPage ? 0 : SUNK_PCT },
        { yPercent: isPage ? SUNK_PCT : 0, ease: "none", scrollTrigger }
      )
    })
    return () => mm.revert()
  }, [isPage, isEnabled])
  return wordRef
}

const PAINTING_HIDDEN: CSSProperties = { opacity: 0 }
const WORD_HIDDEN: CSSProperties = { opacity: 0, transform: "translateY(100%)" }
const WORD_RISE = { opacity: 1, yPercent: 0, duration: 1.6, ease: "expo.out" }
const WORD_SINK = {
  opacity: 0,
  yPercent: 100,
  duration: 0.5,
  ease: "power2.in",
}

// in the home deck the painting settles as it rises under the intro; the word has its own cue
function settlePainting(painting: NodeListOf<Element>) {
  gsap
    .timeline()
    .fromTo(
      painting,
      { opacity: 0 },
      { opacity: 1, duration: 0.6, ease: "power2.out" }
    )
    .fromTo(
      painting,
      { scale: 1.12 },
      { scale: 1, duration: 1.8, ease: "expo.out" },
      0
    )
}

// the summit fades in, then the word climbs out from behind the front ridge
function useSummitEntrance(
  rootRef: RefObject<HTMLDivElement | null>,
  hasIntro: boolean,
  isEntering: boolean,
  isStaged: boolean
) {
  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || !hasIntro) return
    const painting = root.querySelectorAll("[data-terbit-painting]")
    if (!isEntering) {
      if (!isStaged || prefersReducedMotion()) return
      // it painted with the first HTML, so it steps back until its cue instead of flashing before the fade
      const waiting = gsap.context(() => gsap.set(painting, { opacity: 0 }))
      return () => waiting.revert()
    }
    const word = root.querySelectorAll("[data-terbit-word]")
    const mm = gsap.matchMedia()
    mm.add(
      {
        isStill: "(prefers-reduced-motion: reduce)",
        isMoving: "(prefers-reduced-motion: no-preference)",
      },
      ({ conditions }) => {
        if (conditions?.isStill) {
          gsap.set(painting, { opacity: 1 })
          if (!isStaged) gsap.set(word, { opacity: 1, yPercent: 0, y: 0 })
          return
        }
        if (isStaged) {
          settlePainting(painting)
          return
        }
        gsap
          .timeline({ delay: 0.15 })
          .fromTo(
            painting,
            { opacity: 0 },
            { opacity: 1, duration: 1.4, ease: "power2.out" }
          )
          .fromTo(word, { opacity: 0, yPercent: 100, y: 0 }, WORD_RISE, 0.5)
      }
    )
    return () => mm.revert()
  }, [rootRef, hasIntro, isEntering, isStaged])
}

// in the home deck the word rises each time the hero is scrolled to, and sinks again on the way back to the intro
function useStagedWord(
  rootRef: RefObject<HTMLDivElement | null>,
  isStaged: boolean,
  isUp: boolean
) {
  useLayoutEffect(() => {
    const word = rootRef.current?.querySelector("[data-terbit-word]")
    if (!word || !isStaged) return
    // the inline start style reads back in pixels, which would offset the percentages below
    gsap.set(word, { y: 0, yPercent: 100 })
    return () => gsap.killTweensOf(word)
  }, [rootRef, isStaged])

  useLayoutEffect(() => {
    const word = rootRef.current?.querySelector("[data-terbit-word]")
    if (!word || !isStaged) return
    gsap.to(word, {
      ...(isUp ? WORD_RISE : WORD_SINK),
      ...(prefersReducedMotion() ? { duration: 0 } : {}),
      overwrite: true,
    })
  }, [rootRef, isStaged, isUp])
}

export function TerbitSummit({
  title,
  as: Title,
  isStaged,
  isGlimpse,
}: {
  title: string
  as: "h1" | "h2"
  isStaged: boolean
  isGlimpse: boolean
}) {
  const isPage = Title === "h1"
  const wordRef = useWordScroll(isPage, !isStaged)
  const {
    ref: rootRef,
    hasIntro,
    isEntering,
  } = useHeroEnter<HTMLDivElement>(isPage)
  useSummitEntrance(rootRef, hasIntro, isEntering, isStaged)
  useStagedWord(rootRef, isStaged, isEntering && !isGlimpse)
  // the home deck clips the whole hero until its cue, so the painting itself can paint with the first HTML
  // a "next project" teaser waits at the foot of a page whose own hero goes first
  const fetchPriority = isPage || isStaged ? "high" : "auto"
  const paintingStyle = hasIntro && !isStaged ? PAINTING_HIDDEN : undefined
  return (
    <div
      ref={rootRef}
      className="[container-type:size] absolute inset-0 overflow-hidden"
      style={{ background: SKY }}
    >
      <style href="stardom" precedence="default">
        {STARDOM_FACE}
      </style>
      <div
        className="@container absolute left-1/2 w-(--cw) -translate-x-1/2"
        style={{
          ...FRAME,
          aspectRatio: `${PAINTING.width} / ${PAINTING.height}`,
        }}
      >
        <Image
          src={PAINTING.back}
          alt=""
          fill
          preload
          fetchPriority={fetchPriority}
          sizes="100vw"
          data-terbit-painting
          className="object-cover"
          style={paintingStyle}
        />
        <div
          ref={wordRef}
          className="absolute inset-x-0 bottom-(--word-bottom)"
          style={WORD_PLACE}
        >
          <Title
            className="text-center font-['Stardom',serif] text-(length:--word-size) leading-[0.8] font-normal tracking-[-0.02em] whitespace-nowrap text-[#fbf0d9]/90"
            style={{ maskImage: WORD_FADE }}
          >
            <span
              data-terbit-word
              className="inline-block"
              style={hasIntro ? WORD_HIDDEN : undefined}
            >
              {title}
            </span>
          </Title>
        </div>
        <Image
          src={PAINTING.front}
          alt=""
          fill
          preload
          fetchPriority={fetchPriority}
          sizes="100vw"
          data-terbit-painting
          className="object-cover"
          style={paintingStyle}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-45 mix-blend-overlay"
          style={{ backgroundImage: GRAIN, backgroundSize: "220px" }}
        />
      </div>
    </div>
  )
}

// outside the parallax layer, so the fade and the line hold still at the hero's foot
export function TerbitHeroLine({ contribution }: { contribution: string }) {
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-b from-transparent to-black"
      />
      <PlainHeroLine contribution={contribution} />
    </>
  )
}
