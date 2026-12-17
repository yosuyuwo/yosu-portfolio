"use client"

// picking up a Wilmot's tile and dropping it on a free cell; a tap without a drag flips it on touch screens.

import { useEffect, useLayoutEffect, useRef } from "react"
import type { PointerEvent as ReactPointerEvent, RefObject } from "react"
import gsap from "gsap"

import { prefersReducedMotion } from "../../../../../_lib/hero-webgl"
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
  target: Cell | null
}

type TileDragOptions = {
  floorRef: RefObject<HTMLDivElement | null>
  targetRef: RefObject<HTMLDivElement | null>
  metrics: FloorMetrics | null
  blockedBox: Box | null
  isInteractive: boolean
  canFlip: boolean
}

export function useTileDrag({
  floorRef,
  targetRef,
  metrics,
  blockedBox,
  isInteractive,
  canFlip,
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

  useEffect(() => () => gsap.killTweensOf(tileRefs.current), [])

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
    event.currentTarget.setPointerCapture(event.pointerId)
    dragRef.current = {
      index,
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
    showTarget(null)
    if (!drag.isMoving) {
      if (canFlip && event.type === "pointerup") flip(drag.index)
      return
    }
    delete event.currentTarget.dataset.dragging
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
