"use client"

// Gaiana's hero: the catalogue's dresses rising without end round the logotype; a WebGL wall spotlights the dress under the pointer and sways round it.

import { useCallback, useLayoutEffect, useState } from "react"
import type { RefObject } from "react"
import Image from "next/image"
import gsap from "gsap"

import { cn } from "@/lib/utils"

import {
  COLUMN_COUNT,
  PER_COLUMN,
  PHOTO,
  SURFACE,
  loopPhase,
  loopSeconds,
  photoIndex,
  productSrc,
} from "./_lib/wall"
import { useDressWall } from "./_hooks/use-dress-wall"
import {
  LOGOTYPE_G_PATH,
  LOGOTYPE_REST_PATHS,
  LOGOTYPE_VIEWBOX,
} from "./_lib/logotype"
import { useHeroEnter } from "../../_hooks/use-hero-enter"

const RUST = "#853e2a"
const HOVER_TIME_SCALE = 0.25
const HOVER_EASE_S = 1.2

// columns past the third join as the hero widens, so phones keep photos large enough to read
const COLUMN_VISIBILITY = [
  "",
  "",
  "",
  "max-md:hidden",
  "max-md:hidden",
  "max-lg:hidden",
  "max-lg:hidden",
]

const VEIL = `radial-gradient(ellipse 42% 34% at 50% 50%, ${SURFACE} 0%, ${SURFACE}e6 38%, transparent 100%)`
const EDGES = `linear-gradient(to bottom, ${SURFACE} 0%, transparent 20%, transparent 58%, ${SURFACE}f2 92%)`

const COLUMNS = Array.from({ length: COLUMN_COUNT }, (_, c) =>
  Array.from({ length: PER_COLUMN }, (_, row) => productSrc(photoIndex(c, row)))
)

type WallMode = "gl" | "dom"

// each track holds its photos twice; sliding up by half returns it to where it started
function useDomColumns(
  rootRef: RefObject<HTMLDivElement | null>,
  isActive: boolean
) {
  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || !isActive) return
    const tracks = root.querySelectorAll<HTMLElement>("[data-gaiana-track]")
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const loops = Array.from(tracks, (track, c) =>
        gsap
          .fromTo(
            track,
            { yPercent: 0 },
            {
              yPercent: -50,
              duration: loopSeconds(c),
              ease: "none",
              repeat: -1,
            }
          )
          .progress(loopPhase(c))
      )
      const setPace = (timeScale: number) =>
        loops.forEach((loop) =>
          gsap.to(loop, { timeScale, duration: HOVER_EASE_S, ease: "sine.out" })
        )
      const slow = () => setPace(HOVER_TIME_SCALE)
      const resume = () => setPace(1)
      root.addEventListener("pointerenter", slow)
      root.addEventListener("pointerleave", resume)
      const visibility = new IntersectionObserver(([entry]) =>
        loops.forEach((loop) => loop.paused(!entry.isIntersecting))
      )
      visibility.observe(root)
      return () => {
        root.removeEventListener("pointerenter", slow)
        root.removeEventListener("pointerleave", resume)
        visibility.disconnect()
      }
    })
    return () => mm.revert()
  }, [rootRef, isActive])
}

// the logo fades up when the hero enters; the WebGL wall raises its own columns, the DOM fallback's are raised here
function useEntrance(
  rootRef: RefObject<HTMLDivElement | null>,
  {
    hasIntro,
    isEntering,
    isDomWall,
  }: { hasIntro: boolean; isEntering: boolean; isDomWall: boolean }
) {
  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || !hasIntro || !isEntering) return
    const pick = (attr: string) => root.querySelectorAll(`[${attr}]`)
    const settled = { autoAlpha: 1, scale: 1, filter: "blur(0px)" }
    const mm = gsap.matchMedia()
    mm.add(
      {
        isStill: "(prefers-reduced-motion: reduce)",
        isMoving: "(prefers-reduced-motion: no-preference)",
      },
      ({ conditions }) => {
        if (conditions?.isStill) {
          gsap.set(pick("data-gaiana-logo"), settled)
          return
        }
        const tl = gsap
          .timeline({ delay: 0.15, defaults: { ease: "expo.out" } })
          .fromTo(
            pick("data-gaiana-logo"),
            { autoAlpha: 0, scale: 0.96, filter: "blur(8px)" },
            { ...settled, duration: 1.6 },
            0.35
          )
        if (isDomWall)
          tl.from(
            pick("data-gaiana-column"),
            {
              yPercent: 18,
              autoAlpha: 0,
              duration: 1.8,
              stagger: { each: 0.08, from: "center" },
            },
            0
          )
      }
    )
    return () => mm.revert()
  }, [rootRef, hasIntro, isEntering, isDomWall])
}

function Column({ photos, index }: { photos: string[]; index: number }) {
  return (
    <div data-gaiana-column className={cn("min-w-0", COLUMN_VISIBILITY[index])}>
      <div
        data-gaiana-track
        className="flex flex-col gap-3 pb-3 md:gap-4 md:pb-4"
      >
        {[...photos, ...photos].map((src, i) => (
          <Image
            key={`${src}-${i}`}
            src={src}
            alt=""
            width={PHOTO.width}
            height={PHOTO.height}
            sizes="(max-width: 768px) 33vw, (max-width: 1024px) 20vw, 15vw"
            draggable={false}
            className="aspect-3/4 w-full object-cover select-none"
          />
        ))}
      </div>
    </div>
  )
}

function Logotype({ isHidden }: { isHidden: boolean }) {
  return (
    <svg
      data-gaiana-logo
      aria-hidden
      viewBox={`0 0 ${LOGOTYPE_VIEWBOX.width} ${LOGOTYPE_VIEWBOX.height}`}
      fill="none"
      className="relative w-[clamp(11rem,30vw,24rem)]"
      // hidden from the first paint when an entrance will bring it in
      style={{ color: RUST, ...(isHidden ? { opacity: 0 } : null) }}
    >
      <path d={LOGOTYPE_G_PATH} fill="currentColor" />
      {LOGOTYPE_REST_PATHS.map((d) => (
        <path key={d} d={d} fill="currentColor" />
      ))}
    </svg>
  )
}

export function GaianaRunway({
  title,
  as: Title,
}: {
  title: string
  as: "h1" | "h2"
}) {
  const isPage = Title === "h1"
  const {
    ref: rootRef,
    hasIntro,
    isEntering,
  } = useHeroEnter<HTMLDivElement>(isPage)
  const [wallMode, setWallMode] = useState<WallMode>("gl")
  const fallBack = useCallback(() => setWallMode("dom"), [])
  const canvasHostRef = useDressWall(wallMode === "gl", hasIntro, fallBack)
  const isDomWall = wallMode === "dom"
  useDomColumns(rootRef, isDomWall)
  useEntrance(rootRef, { hasIntro, isEntering, isDomWall })

  return (
    <div
      ref={rootRef}
      data-gaiana-root
      data-entering={isEntering}
      className="group absolute inset-0 overflow-hidden"
      style={{ background: SURFACE }}
    >
      <div aria-hidden data-gaiana-wall className="absolute inset-0">
        {isDomWall ? (
          <div className="absolute inset-x-3 grid grid-cols-3 gap-3 md:inset-x-4 md:grid-cols-5 md:gap-4 lg:grid-cols-7">
            {COLUMNS.map((photos, i) => (
              <Column key={i} photos={photos} index={i} />
            ))}
          </div>
        ) : (
          <div
            ref={canvasHostRef}
            className={cn(
              "absolute inset-0 opacity-0 group-data-[wall=gl]:opacity-100",
              hasIntro && "transition-opacity duration-slow"
            )}
          />
        )}
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: `${VEIL}, ${EDGES}` }}
      />
      <div className="pointer-events-none absolute inset-0 grid place-items-center">
        <Logotype isHidden={hasIntro} />
      </div>
      <Title className="sr-only">{title}</Title>
    </div>
  )
}
