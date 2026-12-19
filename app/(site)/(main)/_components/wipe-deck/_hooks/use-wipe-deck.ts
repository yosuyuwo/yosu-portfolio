"use client"

// deck of full-screen panels: wheel, touch and keys move one offset between the current panel and its neighbour.

import { useEffect, useLayoutEffect, useRef, useState } from "react"
import type { RefObject } from "react"
import gsap from "gsap"

import { prefersReducedMotion } from "@/app/_lib/webgl"

import { canScrollWithin } from "../_lib/nested-scroll"
import { placePanels } from "../_lib/place-panels"
import { createWheelGate } from "../_lib/wheel-gate"
import type { DeckStep } from "./use-back-hint"

const IDLE_MS = 110
const COMMIT_RATIO = 0.05
const TOUCH_GAIN = 1.3
const LINE_PX = 16
// a tile is dragged once held; until the finger has clearly moved, it could still be either
const HOLD_TO_DRAG = "[data-hold-to-drag]"
const HELD = "[data-held]"
const HOLD_SLOP_PX = 8
const OWNS_KEYS = "[role=dialog], input, textarea, [contenteditable]"
const FOLLOW = { duration: 0.35, ease: "power3.out" } as const
const SETTLE = { duration: 0.9, ease: "power3.out" } as const
const JUMP = { duration: 1.1, ease: "power3.inOut" } as const

const KEY_STEPS: Partial<Record<string, 1 | -1>> = {
  ArrowDown: 1,
  PageDown: 1,
  " ": 1,
  ArrowUp: -1,
  PageUp: -1,
}

type Touch = {
  x: number
  y: number
  from: number
  mode: "wipe" | "other" | null
}

type DeckOptions = {
  initialIndex: () => number
  onActive: (index: number) => void
  onLand: (index: number) => void
  onStep: (step: DeckStep) => void
}

type Deck = { go: (index: number) => void; stop: () => void }

function startDeck(stage: HTMLElement, options: DeckOptions): Deck {
  const panels = [...stage.querySelectorAll<HTMLElement>("[data-panel]")]
  const gate = createWheelGate()
  const motion = { offset: 0 }
  let heights = panels.map((panel) => panel.clientHeight)
  let current = options.initialIndex()
  let active = -1
  let aim = 0
  let jumpTarget: number | null = null
  let isLanding = false
  let tween: gsap.core.Tween | null = null
  let idleId = 0
  let touch: Touch | null = null

  const neighbour = (direction: number) => jumpTarget ?? current + direction

  // the first panel has nothing above it and the last nothing below
  const limit = (next: number) =>
    gsap.utils.clamp(
      current === 0 ? 0 : -1,
      current === panels.length - 1 ? 0 : 1,
      next
    )

  function render() {
    const { offset } = motion
    const other = neighbour(offset < 0 ? -1 : 1)
    if (offset >= 0) placePanels(panels, heights, current, other, offset)
    else placePanels(panels, heights, other, current, 1 + offset)

    const next = Math.abs(offset) > 0.5 ? other : current
    if (next === active) return
    active = next
    panels.forEach((panel, i) => {
      panel.inert = i !== next
    })
    options.onActive(next)
  }

  function land() {
    current = neighbour(aim)
    jumpTarget = null
    isLanding = false
    aim = 0
    motion.offset = 0
    gate.close(performance.now())
    render()
    options.onLand(current)
  }

  function moveTo(offset: number, vars: gsap.TweenVars) {
    tween?.kill()
    tween = gsap.to(motion, {
      offset,
      ...vars,
      ...(prefersReducedMotion() ? { duration: 0 } : {}),
      onUpdate: render,
    })
  }

  function commit(direction: number, vars: gsap.TweenVars) {
    window.clearTimeout(idleId)
    aim = direction
    isLanding = true
    options.onStep({
      direction,
      target: neighbour(direction),
      isJump: jumpTarget !== null,
    })
    moveTo(direction, { ...vars, onComplete: land })
  }

  function settle() {
    if (Math.abs(aim) > COMMIT_RATIO) {
      commit(Math.sign(aim), SETTLE)
      return
    }
    aim = 0
    moveTo(0, SETTLE)
  }

  function go(index: number) {
    if (isLanding) tween?.progress(1)
    if (index === current) return
    jumpTarget = index
    motion.offset = 0
    commit(index > current ? 1 : -1, JUMP)
  }

  function handleWheel(event: WheelEvent) {
    if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return
    if (canScrollWithin(event.target, stage, event.deltaY)) return
    event.preventDefault()
    const delta = event.deltaMode === 1 ? event.deltaY * LINE_PX : event.deltaY
    const isAccepted = gate.accepts(delta, performance.now())
    if (isLanding || !isAccepted) return
    aim = limit(aim + delta / stage.clientHeight)
    window.clearTimeout(idleId)
    if (Math.abs(aim) === 1) {
      settle()
      return
    }
    moveTo(aim, FOLLOW)
    idleId = window.setTimeout(settle, IDLE_MS)
  }

  function handleTouchStart(event: TouchEvent) {
    touch = null
    if (event.touches.length !== 1 || isLanding) return
    const { clientX: x, clientY: y } = event.touches[0]
    touch = { x, y, from: motion.offset, mode: null }
  }

  function handleTouchMove(event: TouchEvent) {
    if (!touch) return
    const dx = touch.x - event.touches[0].clientX
    const dy = touch.y - event.touches[0].clientY
    if (!touch.mode && event.target instanceof Element) {
      const isOnTile = event.target.closest(HOLD_TO_DRAG) !== null
      if (isOnTile && Math.hypot(dx, dy) < HOLD_SLOP_PX) return
      if (event.target.closest(HELD)) touch.mode = "other"
    }
    if (!touch.mode) {
      const isVertical = Math.abs(dy) > Math.abs(dx)
      const isWipe = isVertical && !canScrollWithin(event.target, stage, dy)
      touch.mode = isWipe ? "wipe" : "other"
      if (isWipe) tween?.kill()
    }
    if (touch.mode !== "wipe") return
    if (event.cancelable) event.preventDefault()
    const pulled = (dy / stage.clientHeight) * TOUCH_GAIN
    aim = limit(touch.from + pulled)
    motion.offset = aim
    render()
  }

  function handleTouchEnd() {
    if (touch?.mode === "wipe") settle()
    touch = null
  }

  function handleKey(event: KeyboardEvent) {
    const step = KEY_STEPS[event.key]
    const focused = document.activeElement ?? document.body
    const isOnBody = focused === document.body
    if (!step || event.defaultPrevented) return
    if (!isOnBody && (event.key === " " || focused.closest(OWNS_KEYS))) return
    if (!isOnBody && canScrollWithin(focused, stage, step)) return
    event.preventDefault()
    if (!isLanding && limit(step) !== 0) commit(step, JUMP)
  }

  const listeners = new AbortController()
  const { signal } = listeners
  stage.addEventListener("wheel", handleWheel, { passive: false, signal })
  stage.addEventListener("touchstart", handleTouchStart, {
    passive: true,
    signal,
  })
  stage.addEventListener("touchmove", handleTouchMove, {
    passive: false,
    signal,
  })
  stage.addEventListener("touchend", handleTouchEnd, { signal })
  stage.addEventListener("touchcancel", handleTouchEnd, { signal })
  window.addEventListener("keydown", handleKey, { signal })
  const resize = new ResizeObserver(() => {
    heights = panels.map((panel) => panel.clientHeight)
    render()
  })
  resize.observe(stage)
  resize.observe(panels[0])
  render()

  return {
    go,
    stop: () => {
      listeners.abort()
      resize.disconnect()
      window.clearTimeout(idleId)
      tween?.kill()
    },
  }
}

export function useWipeDeck(
  stageRef: RefObject<HTMLElement | null>,
  options: Pick<DeckOptions, "initialIndex" | "onLand" | "onStep">
): { activeIndex: number; go: (index: number) => void } {
  const [activeIndex, setActiveIndex] = useState(0)
  const deckRef = useRef<Deck | null>(null)
  const optionsRef = useRef(options)

  useLayoutEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const deck = startDeck(stage, {
      initialIndex: () => optionsRef.current.initialIndex(),
      onLand: (index) => optionsRef.current.onLand(index),
      onStep: (step) => optionsRef.current.onStep(step),
      onActive: setActiveIndex,
    })
    deckRef.current = deck
    return () => {
      deckRef.current = null
      deck.stop()
    }
  }, [stageRef])

  useEffect(() => {
    optionsRef.current = options
  })

  return { activeIndex, go: (index) => deckRef.current?.go(index) }
}
