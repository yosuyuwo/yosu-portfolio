// Wilmot's hero floor maths, after the live page's card grid: square cells across the full width, a few face-down tiles, and a block of merged cells at the centre for the logo, the name and the hero's line.

export const FLOOR = "#0a0a0a"
export const TILE_BACK_SRC = "/works/wilmots/tiles/back.svg"
export const LOGO_SRC = "/works/wilmots/logo.svg"

const TILE_COUNT = 11
const TILE_PAD_RATIO = 0.075
const FACES = [
  "frog",
  "horse",
  "buddha",
  "bomb",
  "rook",
  "gem",
  "wheel",
  "icecream",
  "lightbulb",
  "volcano",
  "watermelon",
  "satellite",
  "sunset",
  "popsicle",
  "noodle",
  "mask",
  "viking",
  "dandelion",
  "apple",
  "rainbow",
  "banana-yellow",
  "eye",
  "house",
  "milk",
] as const

export type Cell = { col: number; row: number }

export type Panel = { col: number; row: number; cols: number; rows: number }

export type FloorMetrics = {
  cols: number
  cell: number
  rows: number
  tileRows: number
  pad: number
  panel: Panel
}

export type Box = { left: number; top: number; right: number; bottom: number }

export function colsFor(width: number): number {
  if (width < 640) return 6
  if (width < 1024) return 10
  return 14
}

function panelFor(cols: number, tileRows: number): Panel {
  const size = cols < 10 ? { cols: 4, rows: 3 } : { cols: 6, rows: 2 }
  return {
    ...size,
    col: Math.floor((cols - size.cols) / 2),
    row: Math.max(0, Math.floor((tileRows - size.rows) / 2)),
  }
}

export function metricsFor(width: number, height: number): FloorMetrics {
  const cols = colsFor(width)
  const cell = width / cols
  const tileRows = Math.max(1, Math.floor(height / cell))
  return {
    cols,
    cell,
    rows: Math.ceil(height / cell),
    tileRows,
    pad: Math.round(cell * TILE_PAD_RATIO),
    panel: panelFor(cols, tileRows),
  }
}

export function isInPanel({ col, row }: Cell, { panel }: FloorMetrics) {
  return (
    col >= panel.col &&
    col < panel.col + panel.cols &&
    row >= panel.row &&
    row < panel.row + panel.rows
  )
}

export function tileOffset({ col, row }: Cell, metrics: FloorMetrics) {
  return {
    x: col * metrics.cell + metrics.pad,
    y: row * metrics.cell + metrics.pad,
  }
}

export function isOnFloor({ col, row }: Cell, metrics: FloorMetrics) {
  return col >= 0 && row >= 0 && col < metrics.cols && row < metrics.tileRows
}

export function cellUnder(x: number, y: number, metrics: FloorMetrics): Cell {
  return {
    col: Math.floor(x / metrics.cell),
    row: Math.floor(y / metrics.cell),
  }
}

export function sameCell(a: Cell, b: Cell) {
  return a.col === b.col && a.row === b.row
}

export function cellTouches({ col, row }: Cell, box: Box, cell: number) {
  return (
    col * cell < box.right &&
    (col + 1) * cell > box.left &&
    row * cell < box.bottom &&
    (row + 1) * cell > box.top
  )
}

function mulberry32(seed: number) {
  let state = seed
  return () => {
    state += 0x6d2b79f5
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function shuffled<T>(items: readonly T[], seed: number): T[] {
  const random = mulberry32(seed)
  const next = [...items]
  for (let i = next.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[next[i], next[j]] = [next[j], next[i]]
  }
  return next
}

export function placeTiles(
  metrics: FloorMetrics,
  isBlocked: (cell: Cell) => boolean
): Cell[] {
  const cells = Array.from(
    { length: metrics.cols * metrics.tileRows },
    (_, i) => ({ col: i % metrics.cols, row: Math.floor(i / metrics.cols) })
  )
  // shuffle before filtering, so a slightly different blocked set moves at most the tiles it covers
  return shuffled(cells, metrics.cols * 7919 + metrics.tileRows)
    .filter((cell) => !isBlocked(cell))
    .slice(0, TILE_COUNT)
}

export function tileFaces(): { src: string; name: string }[] {
  return shuffled(FACES, 2026)
    .slice(0, TILE_COUNT)
    .map((name) => ({ name, src: `/works/wilmots/tiles/${name}.svg` }))
}
