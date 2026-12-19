"use client"

// Wilmot's hero, after its live landing page: a full warehouse grid of face-down tiles round a merged block that holds the logo, the name and the hero's line; tiles can be picked up and moved, and a lens or a tap shows the product beneath.

import { useLayoutEffect, useRef, useState } from "react"
import { Nunito } from "next/font/google"
import gsap from "gsap"

import { cn } from "@/lib/utils"

import {
  LENS_SIZE,
  useFinePointer,
  useLensCursor,
  useTileJiggle,
} from "./_hooks/use-lens-cursor"
import {
  FLOOR,
  LOGO_SRC,
  TILE_BACK_SRC,
  metricsFor,
  tileFaces,
} from "./_lib/floor-layout"
import type { Box, FloorMetrics } from "./_lib/floor-layout"
import { useHeroEnter } from "../../_hooks/use-hero-enter"
import { useFloorIntro } from "./_hooks/use-floor-intro"
import { useTileDrag } from "./_hooks/use-tile-drag"

const nunito = Nunito({ subsets: ["latin"] })

const FACES = tileFaces()
// the panel's type and padding grow with the cells, from a small phone's to a laptop's
const CELL_MIN_PX = 53
const CELL_RANGE_PX = 50
const LABEL_RESERVE_PX = 160
const GRID_LINE = "absolute bg-white/[0.18]"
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
      // a teaser can mount before it has a size; 0 / 0 cells would place everything at NaN
      if (rect.width === 0 || rect.height === 0) return
      setMetrics(metricsFor(rect.width, rect.height))
      // the home deck's hero has no label, so a floor carried over from it blocks no cells either
      const hasLabel = floor.closest("[data-from-deck]") === null
      const label = hasLabel
        ? floor
            .closest("[data-hero-block]")
            ?.querySelector<HTMLElement>(
              "[data-intro-back], [data-handoff-fade]"
            )
        : null
      const row = label?.parentElement?.getBoundingClientRect()
      // offsets skip the label's entrance slide, and a fixed width covers both "Back to home" and "Next project", so page and teaser block the same cells
      setBlockedBox(
        label && row
          ? {
              left: row.left - rect.left + label.offsetLeft,
              right: row.left - rect.left + label.offsetLeft + LABEL_RESERVE_PX,
              top: row.top - rect.top + label.offsetTop,
              bottom: row.top - rect.top + label.offsetTop + label.offsetHeight,
            }
          : null
      )
    }
    // before the first paint, so a floor carried over from another page never blinks
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(floor)
    return () => observer.disconnect()
  }, [])
  return { floorRef, metrics, blockedBox }
}

// separate lines, not bordered cells, so each one can draw itself in
function GridLines({ metrics }: { metrics: FloorMetrics }) {
  const { cols, rows, cell } = metrics
  return (
    <>
      {Array.from({ length: cols }, (_, c) => (
        <div
          key={`column-${c}`}
          data-grid-column
          className={cn(GRID_LINE, "top-0 h-full w-px")}
          style={{ left: (c + 1) * cell - 1 }}
        />
      ))}
      {Array.from({ length: rows }, (_, r) => (
        <div
          key={`row-${r}`}
          data-grid-row
          className={cn(GRID_LINE, "left-0 h-px w-full")}
          style={{ top: (r + 1) * cell - 1 }}
        />
      ))}
    </>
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
  title,
  as: Title,
  className,
  children,
}: {
  metrics: FloorMetrics
  title: string
  as: "h1" | "h2"
  className?: string
  children: string
}) {
  const { panel, cell } = metrics
  const scaled = gsap.utils.clamp(0, 1, (cell - CELL_MIN_PX) / CELL_RANGE_PX)
  const size = (min: number, max: number) =>
    Math.round(gsap.utils.interpolate(min, max, scaled))
  const logoSize = size(36, 56)
  return (
    <div
      className={cn(
        "absolute z-2 flex flex-col justify-center text-white",
        className
      )}
      style={{
        left: panel.col * cell,
        top: panel.row * cell,
        width: panel.cols * cell - 1,
        height: panel.rows * cell - 1,
        padding: size(14, 32),
        gap: size(10, 18),
        background: FLOOR,
      }}
    >
      <div className="flex items-center" style={{ gap: size(10, 16) }}>
        <span
          data-panel-text
          className="relative block shrink-0 overflow-hidden rounded-[6px]"
          style={{ width: logoSize, height: logoSize }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- tiny svg tile, no optimisation to gain */}
          <img
            src={LOGO_SRC}
            alt=""
            width={logoSize}
            height={logoSize}
            draggable={false}
            className="size-full"
          />
        </span>
        <Title
          data-panel-text
          className="leading-none font-bold tracking-tight text-balance"
          style={{ fontSize: size(18, 32) }}
        >
          {title}
        </Title>
      </div>
      <p
        data-panel-text
        className="leading-[1.35] font-medium text-pretty text-white/80"
        style={{ fontSize: size(14, 18) }}
      >
        {children}
      </p>
    </div>
  )
}

export function WilmotsFloor({
  title,
  contribution,
  as: Title,
  isInteractive,
}: {
  title: string
  contribution: string
  as: "h1" | "h2"
  isInteractive: boolean
}) {
  const isPage = Title === "h1"
  const hasFinePointer = useFinePointer()
  const hasLens = isInteractive && hasFinePointer
  const { floorRef, metrics, blockedBox } = useFloorMetrics()
  const targetRef = useRef<HTMLDivElement>(null)
  const cursorRef = useRef<HTMLDivElement>(null)
  const { tileRefs, draggingRef, handlers } = useTileDrag({
    floorRef,
    targetRef,
    metrics,
    blockedBox,
    isInteractive,
    canFlip: !hasLens,
    needsHold: !isPage,
  })
  useLensCursor({ floorRef, cursorRef, draggingRef, isEnabled: hasLens })
  const { hasIntro, isEntering } = useHeroEnter(isPage, floorRef)
  useTileJiggle(tileRefs, hasLens && metrics !== null && isEntering)
  useFloorIntro(floorRef, metrics !== null && isEntering, hasIntro)
  // a teaser is on screen before its entrance starts, so a drawn floor would flash and then draw itself in
  const waitingClass = hasIntro && !isEntering && "motion-safe:opacity-0"
  const tileSize = metrics ? metrics.cell - metrics.pad * 2 : 0

  return (
    <div
      ref={floorRef}
      className={cn(nunito.className, "absolute inset-0 overflow-hidden")}
      style={{ background: FLOOR }}
    >
      {metrics ? (
        <div aria-hidden className={cn("absolute inset-0", waitingClass)}>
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
              data-hold-to-drag={isInteractive ? "" : undefined}
              // a long press would otherwise open the image menu and drop the tile
              onContextMenu={
                isInteractive && !hasLens
                  ? (event) => event.preventDefault()
                  : undefined
              }
              className={cn(
                "group invisible absolute top-0 left-0 z-1 select-none [-webkit-touch-callout:none]",
                isInteractive && "touch-none",
                isInteractive &&
                  !hasLens &&
                  "cursor-grab active:cursor-grabbing"
              )}
              style={{ width: tileSize, height: tileSize }}
              {...(isInteractive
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
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-2 h-1/3"
        style={{
          background: `linear-gradient(to bottom, transparent, ${FLOOR})`,
        }}
      />
      {metrics ? (
        <MergedCells
          metrics={metrics}
          title={title}
          as={Title}
          className={cn(waitingClass)}
        >
          {contribution}
        </MergedCells>
      ) : (
        <Title className="sr-only">{title}</Title>
      )}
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
