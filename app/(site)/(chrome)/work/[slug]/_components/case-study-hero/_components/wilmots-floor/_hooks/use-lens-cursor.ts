"use client"

// the live page's mouse cursor: a dot that opens into a lens over a tile, showing the product hidden under its back.

import { useEffect, useSyncExternalStore } from "react"
import type { RefObject } from "react"
import gsap from "gsap"

import { prefersReducedMotion } from "../../../../../_lib/hero-webgl"

export const LENS_SIZE = 112
const MODE_SIZES = { idle: 8, button: 30, lens: LENS_SIZE, hidden: 0 }
const RESIZE_S = 0.35
const JIGGLE_MIN_S = 6
const JIGGLE_MAX_S = 14
const FINE_POINTER = "(hover: hover) and (pointer: fine)"
const HIDE_NATIVE = ["cursor-none", "[&_*]:cursor-none"]

type Mode = keyof typeof MODE_SIZES

export function useFinePointer() {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia(FINE_POINTER)
      query.addEventListener("change", onChange)
      return () => query.removeEventListener("change", onChange)
    },
    () => window.matchMedia(FINE_POINTER).matches,
    () => false
  )
}

function clipLens(tile: Element | null, radius: number, x: number, y: number) {
  const lens = tile?.querySelector<HTMLElement>("[data-tile-lens]")
  if (!lens) return
  const rect = lens.getBoundingClientRect()
  lens.style.clipPath = `circle(${radius}px at ${x - rect.left}px ${y - rect.top}px)`
}

export function useLensCursor({
  floorRef,
  cursorRef,
  draggingRef,
  isEnabled,
}: {
  floorRef: RefObject<HTMLDivElement | null>
  cursorRef: RefObject<HTMLDivElement | null>
  draggingRef: RefObject<boolean>
  isEnabled: boolean
}) {
  useEffect(() => {
    const floor = floorRef.current
    const cursor = cursorRef.current
    if (!isEnabled || !floor || !cursor) return
    const host = floor.closest<HTMLElement>("[data-hero-block]") ?? floor
    host.classList.add(...HIDE_NATIVE)

    const state = {
      size: MODE_SIZES.idle,
      mode: "idle" as Mode,
      tile: null as Element | null,
      x: 0,
      y: 0,
    }
    const paint = () => {
      gsap.set(cursor, { scale: state.size / LENS_SIZE })
      const radius = state.mode === "lens" ? state.size / 2 : 0
      clipLens(state.tile, radius, state.x, state.y)
    }
    const toMode = (mode: Mode) => {
      if (mode === state.mode) return
      state.mode = mode
      cursor.dataset.mode = mode
      gsap.to(state, {
        size: MODE_SIZES[mode],
        duration: prefersReducedMotion() ? 0 : RESIZE_S,
        ease: "power3.out",
        overwrite: true,
        onUpdate: paint,
      })
    }
    const leaveTile = (next: Element | null) => {
      if (next === state.tile) return
      clipLens(state.tile, 0, state.x, state.y)
      state.tile = next
    }

    const onMove = (event: PointerEvent) => {
      const rect = floor.getBoundingClientRect()
      state.x = event.clientX
      state.y = event.clientY
      gsap.set(cursor, {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        autoAlpha: 1,
      })
      if (draggingRef.current) {
        leaveTile(null)
        toMode("hidden")
        return
      }
      const target = event.target instanceof Element ? event.target : null
      const tile = target?.closest("[data-wilmots-tile]") ?? null
      leaveTile(tile)
      toMode(target?.closest("a, button") ? "button" : tile ? "lens" : "idle")
      paint()
    }
    const onLeave = () => {
      gsap.set(cursor, { autoAlpha: 0 })
      leaveTile(null)
      toMode("idle")
    }

    host.addEventListener("pointermove", onMove)
    host.addEventListener("pointerleave", onLeave)
    return () => {
      host.removeEventListener("pointermove", onMove)
      host.removeEventListener("pointerleave", onLeave)
      host.classList.remove(...HIDE_NATIVE)
      gsap.killTweensOf(state)
    }
  }, [floorRef, cursorRef, draggingRef, isEnabled])
}

// a tile now and then shuffles in place, as if something on the shelf moved
export function useTileJiggle(
  tileRefs: RefObject<(HTMLDivElement | null)[]>,
  isEnabled: boolean
) {
  useEffect(() => {
    if (!isEnabled || prefersReducedMotion()) return
    const shells = tileRefs.current
      .map((tile) => tile?.querySelector("[data-tile-shell]"))
      .filter((shell): shell is Element => Boolean(shell))
    const calls = shells.map((shell) => {
      const shake = () => {
        const sign = Math.random() < 0.5 ? -1 : 1
        gsap
          .timeline({ onComplete: schedule })
          .to(shell, { x: sign * 2.5, rotation: sign * 1.5, duration: 0.09 })
          .to(shell, { x: -sign * 1.5, rotation: -sign, duration: 0.09 })
          .to(shell, { x: 0, rotation: 0, duration: 0.14, ease: "power2.out" })
      }
      const schedule = () => {
        call.delay = gsap.delayedCall(
          gsap.utils.random(JIGGLE_MIN_S, JIGGLE_MAX_S),
          shake
        )
      }
      const call: { delay: gsap.core.Tween | null } = { delay: null }
      schedule()
      return call
    })
    return () => {
      calls.forEach((call) => call.delay?.kill())
      gsap.killTweensOf(shells)
      gsap.set(shells, { x: 0, rotation: 0 })
    }
  }, [tileRefs, isEnabled])
}
