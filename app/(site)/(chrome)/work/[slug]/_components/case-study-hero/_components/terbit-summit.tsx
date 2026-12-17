"use client"

// Terbit's hero, after its landing page's ending: "Terbit" rising behind the summit's mountains like the sun it is named for, first as its entrance and then with the scroll.

import { useEffect, useLayoutEffect, useRef } from "react"
import type { CSSProperties, RefObject } from "react"
import Image from "next/image"
import gsap from "gsap"

import { useHeroEnter } from "../_hooks/use-hero-enter"
import { PlainHeroLine } from "./hero-line"

const PAINTING = {
  back: "/works/terbit/hero-summit.webp",
  front: "/works/terbit/hero-summit-front.webp",
  width: 1536,
  height: 1024,
}
const SKY = "#4f8bca"
const STARDOM_CSS =
  "https://api.fontshare.com/v2/css?f[]=stardom@400&display=swap"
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
function useWordScroll(isPage: boolean) {
  const wordRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const word = wordRef.current
    const hero = word?.closest("[data-hero-block]")
    if (!word || !hero) return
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
  }, [isPage])
  return wordRef
}

const PAINTING_HIDDEN: CSSProperties = { opacity: 0 }
const WORD_HIDDEN: CSSProperties = { opacity: 0, transform: "translateY(100%)" }

// the summit fades in, then the word climbs out from behind the front ridge
function useSummitEntrance(
  rootRef: RefObject<HTMLDivElement | null>,
  hasIntro: boolean,
  isEntering: boolean
) {
  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || !hasIntro || !isEntering) return
    const painting = root.querySelectorAll("[data-terbit-painting]")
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
          gsap.set(word, { opacity: 1, yPercent: 0, y: 0 })
          return
        }
        gsap
          .timeline({ delay: 0.15 })
          .fromTo(
            painting,
            { opacity: 0 },
            { opacity: 1, duration: 1.4, ease: "power2.out" }
          )
          .fromTo(
            word,
            { opacity: 0, yPercent: 100, y: 0 },
            { opacity: 1, yPercent: 0, duration: 1.6, ease: "expo.out" },
            0.5
          )
      }
    )
    return () => mm.revert()
  }, [rootRef, hasIntro, isEntering])
}

export function TerbitSummit({
  title,
  as: Title,
}: {
  title: string
  as: "h1" | "h2"
}) {
  const isPage = Title === "h1"
  const wordRef = useWordScroll(isPage)
  const {
    ref: rootRef,
    hasIntro,
    isEntering,
  } = useHeroEnter<HTMLDivElement>(isPage)
  useSummitEntrance(rootRef, hasIntro, isEntering)
  const paintingStyle = hasIntro ? PAINTING_HIDDEN : undefined
  return (
    <div
      ref={rootRef}
      className="[container-type:size] absolute inset-0 overflow-hidden"
      style={{ background: SKY }}
    >
      <link rel="stylesheet" href={STARDOM_CSS} precedence="default" />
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
