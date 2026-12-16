"use client"

// PROTOTYPE: Wilmot's hero, after its live landing page: a full warehouse grid of face-down tiles round a merged block that holds the hero's line; tiles can be picked up and moved, and a lens or a tap shows the product beneath.

import { useLayoutEffect, useRef, useState } from "react"
import { Nunito } from "next/font/google"

import { cn } from "@/lib/utils"

import {
  LENS_SIZE,
  useFinePointer,
  useLensCursor,
  useTileJiggle,
} from "./wilmots-cursor"
import {
  FLOOR,
  TILE_BACK_SRC,
  metricsFor,
  tileFaces,
} from "./wilmots-floor-layout"
import type { Box, FloorMetrics } from "./wilmots-floor-layout"
import { useTileDrag } from "./wilmots-tile-drag"

const nunito = Nunito({ subsets: ["latin"] })

const FACES = tileFaces()
const PANEL_TEXT_RATIO = 0.22
const PANEL_TEXT_MIN_PX = 16
const PANEL_TEXT_MAX_PX = 28
const TILE_SHELL =
  "relative block size-full rounded-[6px] shadow-[4px_4px_0_0_rgb(0_0_0/0.85)] transition-[outline-color] duration-fast outline-1 outline-offset-4 outline-transparent group-data-dragging:outline-white"
const TILE_SIDE =
  "absolute inset-0 overflow-hidden rounded-[6px] backface-hidden"
const TILE_RIM =
  "pointer-events-none absolute inset-0 rounded-[6px] shadow-[inset_0_0_0_3px_rgb(255_255_255/0.3),inset_0_1px_0_0_rgb(255_255_255/0.15)]"

function useFloorMetrics() {
  const floorRef = useRef<HTMLDivElement>(null)
  const [metrics, setMetrics] = useState<FloorMetrics | null>(null)
  const [blockedBox, setBlockedBox] = useState<Box | null>(null)
  useLayoutEffect(() => {
    const floor = floorRef.current
    if (!floor) return
    const measure = () => {
      const rect = floor.getBoundingClientRect()
      setMetrics(metricsFor(rect.width, rect.height))
      const label = floor
        .closest("[data-hero-block]")
        ?.querySelector("[data-intro-back], [data-handoff-fade]")
        ?.getBoundingClientRect()
      setBlockedBox(
        label
          ? {
              left: label.left - rect.left,
              right: label.right - rect.left,
              top: label.top - rect.top,
              bottom: label.bottom - rect.top,
            }
          : null
      )
    }
    const observer = new ResizeObserver(measure)
    observer.observe(floor)
    return () => observer.disconnect()
  }, [])
  return { floorRef, metrics, blockedBox }
}

function GridLines({ metrics }: { metrics: FloorMetrics }) {
  return (
    <div
      className="grid w-full"
      style={{ gridTemplateColumns: `repeat(${metrics.cols}, minmax(0, 1fr))` }}
    >
      {Array.from({ length: metrics.cols * metrics.rows }, (_, i) => (
        <div
          key={i}
          className="aspect-square border-r border-b border-white/[0.18]"
        />
      ))}
    </div>
  )
}

function Tile({ face, size }: { face: string; size: number }) {
  return (
    <span data-tile-shell className={cn(TILE_SHELL, "perspective-[800px]")}>
      <span data-tile-flipper className="relative block size-full transform-3d">
        <span className={TILE_SIDE}>
          {/* eslint-disable-next-line @next/next/no-img-element -- tiny svg tile, no optimisation to gain */}
          <img
            src={TILE_BACK_SRC}
            alt=""
            width={size}
            height={size}
            draggable={false}
            className="size-full"
          />
        </span>
        <span className={cn(TILE_SIDE, "rotate-y-180")}>
          {/* eslint-disable-next-line @next/next/no-img-element -- tiny svg tile, no optimisation to gain */}
          <img
            src={face}
            alt=""
            width={size}
            height={size}
            draggable={false}
            className="size-full"
          />
        </span>
      </span>
      <span
        data-tile-lens
        className="absolute inset-0 overflow-hidden rounded-[6px]"
        style={{ clipPath: "circle(0px at 50% 50%)" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- tiny svg tile, no optimisation to gain */}
        <img
          src={face}
          alt=""
          width={size}
          height={size}
          draggable={false}
          className="size-full"
        />
      </span>
      <span className={TILE_RIM} />
    </span>
  )
}

// the panel sits on its cells' lines: one pixel short, so its own right and bottom lines stay visible
function MergedCells({
  metrics,
  children,
}: {
  metrics: FloorMetrics
  children: string
}) {
  const { panel, cell } = metrics
  const fontSize = Math.min(
    PANEL_TEXT_MAX_PX,
    Math.max(PANEL_TEXT_MIN_PX, cell * PANEL_TEXT_RATIO)
  )
  return (
    <p
      className="absolute z-2 flex items-center font-semibold tracking-tight text-pretty text-white/85"
      style={{
        left: panel.col * cell,
        top: panel.row * cell,
        width: panel.cols * cell - 1,
        height: panel.rows * cell - 1,
        padding: `0 ${Math.round(cell * 0.3)}px`,
        fontSize,
        lineHeight: 1.3,
        background: FLOOR,
      }}
    >
      {children}
    </p>
  )
}

export function WilmotsFloor({
  title,
  contribution,
  as: Title,
}: {
  title: string
  contribution: string
  as: "h1" | "h2"
}) {
  const isPage = Title === "h1"
  const hasFinePointer = useFinePointer()
  const hasLens = isPage && hasFinePointer
  const { floorRef, metrics, blockedBox } = useFloorMetrics()
  const targetRef = useRef<HTMLDivElement>(null)
  const cursorRef = useRef<HTMLDivElement>(null)
  const { tileRefs, draggingRef, handlers } = useTileDrag({
    floorRef,
    targetRef,
    metrics,
    blockedBox,
    isInteractive: isPage,
    canFlip: !hasLens,
  })
  useLensCursor({ floorRef, cursorRef, draggingRef, isEnabled: hasLens })
  useTileJiggle(tileRefs, hasLens && metrics !== null)
  const tileSize = metrics ? metrics.cell - metrics.pad * 2 : 0

  return (
    <div
      ref={floorRef}
      className={cn(nunito.className, "absolute inset-0 overflow-hidden")}
      style={{ background: FLOOR }}
    >
      {metrics ? (
        <div aria-hidden className="absolute inset-0">
          <GridLines metrics={metrics} />
          <div
            ref={targetRef}
            className="absolute top-0 left-0 bg-white/10 opacity-0"
            style={{ width: metrics.cell, height: metrics.cell }}
          />
          {FACES.map(({ name, src }, i) => (
            <div
              key={name}
              ref={(node) => {
                tileRefs.current[i] = node
              }}
              data-wilmots-tile
              className={cn(
                "group invisible absolute top-0 left-0 z-1 select-none",
                isPage && "touch-none",
                isPage && !hasLens && "cursor-grab active:cursor-grabbing"
              )}
              style={{ width: tileSize, height: tileSize }}
              {...(isPage
                ? {
                    onPointerDown: handlers.onPointerDown(i),
                    onPointerMove: handlers.onPointerMove,
                    onPointerUp: handlers.onPointerUp,
                    onPointerCancel: handlers.onPointerCancel,
                  }
                : {})}
            >
              <Tile face={src} size={tileSize} />
            </div>
          ))}
        </div>
      ) : null}
      <Title className="sr-only">{title}</Title>
      {metrics ? (
        <MergedCells metrics={metrics}>{contribution}</MergedCells>
      ) : null}
      {hasLens ? (
        <div
          ref={cursorRef}
          aria-hidden
          data-mode="idle"
          className="pointer-events-none invisible absolute top-0 left-0 z-30 rounded-full border border-white bg-white mix-blend-difference transition-[background-color] duration-fast data-[mode=lens]:bg-transparent"
          style={{
            width: LENS_SIZE,
            height: LENS_SIZE,
            margin: -LENS_SIZE / 2,
          }}
        />
      ) : null}
    </div>
  )
}
