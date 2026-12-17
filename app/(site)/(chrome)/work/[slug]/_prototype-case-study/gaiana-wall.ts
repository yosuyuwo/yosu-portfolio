// PROTOTYPE: Gaiana's dress wall: its photos and the column layout the DOM and WebGL walls share.

export const PRODUCT_COUNT = 18

export const PHOTO = { width: 400, height: 533 }
export const COLUMN_COUNT = 7
export const PER_COLUMN = 6
export const SURFACE = "#f6f2ee"

const BASE_LOOP_S = 46
const LOOP_SPREAD_S = 3
const MD_PX = 768
const LG_PX = 1024

export function productSrc(index: number): string {
  return `/works/gaiana/products/${String(index + 1).padStart(2, "0")}.webp`
}

// strides by the column count so no two neighbours share a dress
export function photoIndex(column: number, row: number): number {
  return (column + (row % PER_COLUMN) * COLUMN_COUNT) % PRODUCT_COUNT
}

export function loopSeconds(column: number): number {
  return BASE_LOOP_S + ((column * 5) % COLUMN_COUNT) * LOOP_SPREAD_S
}

export function loopPhase(column: number): number {
  return (column * 0.37) % 1
}

export type WallLayout = {
  cols: number
  margin: number
  gap: number
  colW: number
  cellH: number
}

// mirrors the DOM grid: 3 / 5 / 7 columns at the md and lg breakpoints, 12px or 16px gutters
export function wallLayout(viewportWidth: number, width: number): WallLayout {
  const cols = viewportWidth >= LG_PX ? 7 : viewportWidth >= MD_PX ? 5 : 3
  const gap = viewportWidth >= MD_PX ? 16 : 12
  const colW = (width - gap * 2 - gap * (cols - 1)) / cols
  return {
    cols,
    margin: gap,
    gap,
    colW,
    cellH: (colW * PHOTO.height) / PHOTO.width,
  }
}
