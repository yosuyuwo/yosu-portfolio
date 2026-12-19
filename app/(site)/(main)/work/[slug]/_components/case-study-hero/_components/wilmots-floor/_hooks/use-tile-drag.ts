"use client"

// picking up a Wilmot's tile and dropping it on a free cell; a tap without a drag flips it on touch screens.

import { useEffect, useLayoutEffect, useRef } from "react"
import type { PointerEvent as ReactPointerEvent, RefObject } from "react"
import gsap from "gsap"

import { prefersReducedMotion } from "@/app/_lib/webgl"
import {
  cellTouches,
  cellUnder,
  isInPanel,
  isOnFloor,
  placeTiles,
  sameCell,
  tileOffset,
} from "../_lib/floor-layout"
import type { Box, Cell, FloorMetrics } from "../_lib/floor-layout"

const SETTLE_S = 0.45
const FLIP_S = 0.35
const FINE_THRESHOLD_PX = 4
const COARSE_THRESHOLD_PX = 8
const HOLD_MS = 220

function isBlockedOn(cell: Cell, metrics: FloorMetrics, label: Box | null) {
  return (
    isInPanel(cell, metrics) ||
    (label !== null && cellTouches(cell, label, metrics.cell))
  )
}

type Drag = {
  index: number
  pointerX: number
  pointerY: number
  isMoving: boolean
  isHeld: boolean
  holdId: number
  target: Cell | null
}

type TileDragOptions = {
  floorRef: RefObject<HTMLDivElement | null>
  targetRef: RefObject<HTMLDivElement | null>
  metrics: FloorMetrics | null
  blockedBox: Box | null
  isInteractive: boolean
  canFlip: boolean
  // in the home deck a finger must rest on a tile to pick it up, so a swipe still changes the work
  needsHold: boolean
}

export function useTileDrag({
  floorRef,
  targetRef,
  metrics,
  blockedBox,
  isInteractive,
  canFlip,
  needsHold,
}: TileDragOptions) {
  const tileRefs = useRef<(HTMLDivElement | null)[]>([])
  const placesRef = useRef<Cell[]>([])
  const placedColsRef = useRef(0)
  const flippedRef = useRef<boolean[]>([])
  const dragRef = useRef<Drag | null>(null)
  const draggingRef = useRef(false)

  const isBlocked = (cell: Cell) =>
    metrics !== null && isBlockedOn(cell, metrics, blockedBox)

  useLayoutEffect(() => {
    if (!metrics) return
    if (placedColsRef.current !== metrics.cols) {
      placedColsRef.current = metrics.cols
      placesRef.current = placeTiles(metrics, (cell) =>
        isBlockedOn(cell, metrics, blockedBox)
      )
      flippedRef.current = placesRef.current.map(() => false)
      tileRefs.current.forEach((tile) => {
        const flipper = tile?.querySelector("[data-tile-flipper]")
        if (flipper) gsap.set(flipper, { rotateY: 0 })
      })
    }
    tileRefs.current.forEach((tile, i) => {
      const place = placesRef.current[i]
      if (!tile || !place) return
      gsap.set(tile, {
        ...tileOffset(place, metrics),
        autoAlpha: isOnFloor(place, metrics) ? 1 : 0,
      })
    })
  }, [metrics, blockedBox])

  useEffect(
    () => () => {
      window.clearTimeout(dragRef.current?.holdId)
      gsap.killTweensOf(tileRefs.current)
    },
    []
  )

  const showTarget = (cell: Cell | null) => {
    const target = targetRef.current
    if (!target || !metrics) return
    target.style.opacity = cell ? "1" : "0"
    if (cell) {
      target.style.transform = `translate(${cell.col * metrics.cell}px, ${cell.row * metrics.cell}px)`
    }
  }

  const freeCellAt = (event: ReactPointerEvent, index: number) => {
    const floor = floorRef.current
    if (!floor || !metrics) return null
    const rect = floor.getBoundingClientRect()
    const cell = cellUnder(
      event.clientX - rect.left,
      event.clientY - rect.top,
      metrics
    )
    const isTaken = placesRef.current.some(
      (place, i) => i !== index && sameCell(place, cell)
    )
    return isOnFloor(cell, metrics) && !isTaken && !isBlocked(cell)
      ? cell
      : null
  }

  const flip = (index: number) => {
    const flipper = tileRefs.current[index]?.querySelector(
      "[data-tile-flipper]"
    )
    if (!flipper) return
    flippedRef.current[index] = !flippedRef.current[index]
    gsap.to(flipper, {
      rotateY: flippedRef.current[index] ? 180 : 0,
      duration: prefersReducedMotion() ? 0 : FLIP_S,
      ease: "power2.inOut",
    })
  }

  const onPointerDown = (index: number) => (event: ReactPointerEvent) => {
    if (!isInteractive || !metrics || event.button !== 0) return
    const tile = event.currentTarget
    tile.setPointerCapture(event.pointerId)
    const mustHold = needsHold && event.pointerType !== "mouse"
    window.clearTimeout(dragRef.current?.holdId)
    const pickUp = () => {
      if (dragRef.current?.index !== index) return
      dragRef.current.isHeld = true
      tile.setAttribute("data-held", "")
      tile.setAttribute("data-dragging", "")
    }
    dragRef.current = {
      index,
      isHeld: !mustHold,
      holdId: mustHold ? window.setTimeout(pickUp, HOLD_MS) : 0,
      pointerX: event.clientX,
      pointerY: event.clientY,
      isMoving: false,
      target: null,
    }
  }

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag || !metrics) return
    const dx = event.clientX - drag.pointerX
    const dy = event.clientY - drag.pointerY
    const threshold =
      event.pointerType === "mouse" ? FINE_THRESHOLD_PX : COARSE_THRESHOLD_PX
    if (!drag.isMoving && Math.hypot(dx, dy) < threshold) return
    if (!drag.isHeld) {
      window.clearTimeout(drag.holdId)
      dragRef.current = null
      return
    }
    if (!drag.isMoving) {
      drag.isMoving = true
      draggingRef.current = true
      event.currentTarget.dataset.dragging = ""
    }
    const base = tileOffset(placesRef.current[drag.index], metrics)
    gsap.set(event.currentTarget, { x: base.x + dx, y: base.y + dy, zIndex: 3 })
    drag.target = freeCellAt(event, drag.index)
    showTarget(drag.target)
  }

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag || !metrics) return
    dragRef.current = null
    draggingRef.current = false
    window.clearTimeout(drag.holdId)
    const wasPickedUp = event.currentTarget.hasAttribute("data-held")
    event.currentTarget.removeAttribute("data-held")
    event.currentTarget.removeAttribute("data-dragging")
    showTarget(null)
    if (!drag.isMoving) {
      const isTap = event.type === "pointerup" && !wasPickedUp
      if (canFlip && isTap) flip(drag.index)
      return
    }
    const { target } = drag
    placesRef.current = placesRef.current.map((place, i) =>
      i === drag.index && target ? target : place
    )
    gsap.to(event.currentTarget, {
      ...tileOffset(placesRef.current[drag.index], metrics),
      zIndex: 1,
      duration: prefersReducedMotion() ? 0 : SETTLE_S,
      ease: "expo.out",
    })
  }

  return {
    tileRefs,
    draggingRef,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel: onPointerUp,
    },
  }
}
