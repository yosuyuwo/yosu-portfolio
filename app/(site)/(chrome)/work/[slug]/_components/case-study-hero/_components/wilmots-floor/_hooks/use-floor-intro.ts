"use client"

// Wilmot's hero entrance: the grid's lines draw across the floor, the name and line fade up, then the tiles land one by one.

import { useLayoutEffect } from "react"
import type { RefObject } from "react"
import gsap from "gsap"

const INTRO_DELAY_S = 0.15
const LINE_DRAW_S = 1.1
const COLUMN_STAGGER_S = 0.035
const ROW_STAGGER_S = 0.05
const ROWS_AT_S = 0.15
const TEXT_AT_S = 0.5
const TILES_AT_S = 0.7
const TILE_STAGGER_S = 0.07

export function useFloorIntro(
  floorRef: RefObject<HTMLDivElement | null>,
  isReady: boolean,
  hasIntro: boolean
) {
  useLayoutEffect(() => {
    const floor = floorRef.current
    if (!floor || !isReady || !hasIntro) return
    const pick = (attr: string) => floor.querySelectorAll(`[${attr}]`)
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({ delay: INTRO_DELAY_S, defaults: { ease: "expo.out" } })
        .from(pick("data-grid-column"), {
          scaleY: 0,
          transformOrigin: "top",
          duration: LINE_DRAW_S,
          stagger: COLUMN_STAGGER_S,
        })
        .from(
          pick("data-grid-row"),
          {
            scaleX: 0,
            transformOrigin: "left",
            duration: LINE_DRAW_S,
            stagger: ROW_STAGGER_S,
          },
          ROWS_AT_S
        )
        .from(
          pick("data-panel-text"),
          { autoAlpha: 0, y: 12, duration: 0.9, stagger: 0.08 },
          TEXT_AT_S
        )
        .from(
          pick("data-tile-shell"),
          {
            autoAlpha: 0,
            scale: 0.85,
            duration: 0.6,
            ease: "back.out(1.6)",
            stagger: { each: TILE_STAGGER_S, from: "random" },
          },
          TILES_AT_S
        )
    })
    return () => mm.revert()
  }, [floorRef, isReady, hasIntro])
}
