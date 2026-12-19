// displacement maps for the island's glass: red bends sideways, blue bends up and down, #800080 bends nothing.

const RIM_PX = 12
const BAR_RADIUS_PX = 22
export const LENS_RADIUS_PX = 10

// how the indicator looks through a drop: the middle is mirrored and enlarged, the edges squeeze in what lies just outside
const LENS_MIDDLE = 0.75
const LENS_EDGE = 0.5
const LENS_REACH = 1 + LENS_MIDDLE + LENS_EDGE
const LENS_STOPS = 12

type Ramp = readonly { offset: number; level: number }[]

// panels wipe past vertically, so a stronger up-down bend would fold their edge into a stripe across the bar
const BAR_VERTICAL_STRENGTH = 0.3

const FLAT_RAMP: Ramp = [{ offset: 0, level: 0.5 }]

function rimRamp(strength: number): Ramp {
  return [
    { offset: 0, level: 0.5 + strength / 2 },
    { offset: 1, level: 0.5 - strength / 2 },
  ]
}

// level 0.5 stays put
function lensRamp(): Ramp {
  return Array.from({ length: LENS_STOPS + 1 }, (_, i) => {
    const offset = i / LENS_STOPS
    const from = offset * 2 - 1
    const seen = -(LENS_MIDDLE * from + LENS_EDGE * from ** 3)
    const bend = (seen - from) / LENS_REACH
    return { offset, level: 0.5 + bend / 2 }
  })
}

function stops(ramp: Ramp, toColor: (level: number) => string): string {
  return ramp
    .map(
      ({ offset, level }) =>
        `<stop offset="${offset}" stop-color="${toColor(Math.round(level * 255))}"/>`
    )
    .join("")
}

function toDataUrl(
  width: number,
  height: number,
  {
    x,
    y,
    radius,
    extra = "",
  }: { x: Ramp; y: Ramp; radius: number; extra?: string }
): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><defs><linearGradient id="x">${stops(x, (level) => `rgb(${level},0,0)`)}</linearGradient><linearGradient id="y" x2="0" y2="1">${stops(y, (level) => `rgb(0,0,${level})`)}</linearGradient></defs><rect width="100%" height="100%" rx="${radius}" fill="url(#x)"/><rect width="100%" height="100%" rx="${radius}" fill="url(#y)" style="mix-blend-mode:screen"/>${extra}</svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

// the bar: only the rim bends, the middle stays true
export function barMap(width: number, height: number): string {
  const innerWidth = Math.max(0, width - RIM_PX * 2)
  const innerHeight = Math.max(0, height - RIM_PX * 2)
  return toDataUrl(width, height, {
    x: rimRamp(1),
    y: rimRamp(BAR_VERTICAL_STRENGTH),
    radius: 0,
    extra: `<rect x="${RIM_PX}" y="${RIM_PX}" width="${innerWidth}" height="${innerHeight}" rx="${BAR_RADIUS_PX - RIM_PX}" fill="#800080" style="filter:blur(${RIM_PX / 2}px)"/>`,
  })
}

// a sliding indicator would otherwise hand the filter a new image to decode on every frame
const LENS_STEP_PX = 8
const lensMaps = new Map<string, string>()

// the indicator: mirrors its backdrop left to right, never top to bottom, where a passing panel would show at the wrong end; its alpha is also its shape
export function lensMap(width: number, height: number): string {
  const stepWidth = Math.max(
    LENS_STEP_PX,
    Math.round(width / LENS_STEP_PX) * LENS_STEP_PX
  )
  const key = `${stepWidth}x${Math.round(height)}`
  const cached = lensMaps.get(key)
  if (cached) return cached
  const map = toDataUrl(stepWidth, Math.round(height), {
    x: lensRamp(),
    y: FLAT_RAMP,
    radius: LENS_RADIUS_PX,
  })
  lensMaps.set(key, map)
  return map
}

export function lensBend(width: number): number {
  return width * LENS_REACH
}
