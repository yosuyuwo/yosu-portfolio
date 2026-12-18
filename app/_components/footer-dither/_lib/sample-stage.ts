// light dots on dark already separate the features; a full boost would punch them into black blobs
const DETAIL_BOOST = 0.9
const LIGHT_INK_DETAIL_BOOST = 0.4
const DETAIL_COLUMNS = 22
// the old wordmark's fade, in em below the letters' top edge
const TEXT_FADE_FROM = 0.2
const TEXT_FADE_TO = 0.78

export type Box = { x: number; y: number; width: number; height: number }
export type Cutout = { photo: HTMLImageElement; outline: HTMLImageElement }

export function context2d(width: number, height: number) {
  const canvas = document.createElement("canvas")
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext("2d", { willReadFrequently: true })
  if (ctx) ctx.imageSmoothingQuality = "high"
  return ctx
}

const brightness = (data: Uint8ClampedArray, i: number) =>
  data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114

function readScaled(image: CanvasImageSource, width: number, height: number) {
  const ctx = context2d(width, height)
  ctx?.drawImage(image, 0, 0, width, height)
  return ctx?.getImageData(0, 0, width, height).data
}

function samplePerson(
  { photo, outline }: Cutout,
  width: number,
  height: number
) {
  const tiny = context2d(
    DETAIL_COLUMNS,
    Math.ceil((DETAIL_COLUMNS * height) / width)
  )
  if (!tiny) return null
  tiny.drawImage(photo, 0, 0, tiny.canvas.width, tiny.canvas.height)
  const person = readScaled(photo, width, height)
  const border = readScaled(outline, width, height)
  const blurred = readScaled(tiny.canvas, width, height)
  return person && border && blurred ? { person, border, blurred } : null
}

// redraws the DOM wordmark letter by letter, so the dots sit exactly where the text did
function sampleText(
  letters: HTMLElement[],
  origin: DOMRect,
  cols: number,
  rows: number,
  scale: number
) {
  const ctx = context2d(cols, rows)
  if (!ctx || !letters.length) return null
  ctx.scale(scale, scale)
  let top = 0
  let size = 0
  for (const letter of letters) {
    const style = getComputedStyle(letter)
    const rect = letter.getBoundingClientRect()
    ctx.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
    const char = letter.textContent ?? ""
    const { fontBoundingBoxAscent: up, fontBoundingBoxDescent: down } =
      ctx.measureText(char)
    const baseline = rect.top - origin.top + (rect.height - up - down) / 2 + up
    ctx.fillText(char, rect.left - origin.left, baseline)
    top = rect.top - origin.top
    size = parseFloat(style.fontSize)
  }
  const fade = ctx.createLinearGradient(
    0,
    top + TEXT_FADE_FROM * size,
    0,
    top + TEXT_FADE_TO * size
  )
  fade.addColorStop(0, "#000")
  fade.addColorStop(1, "transparent")
  ctx.globalCompositeOperation = "destination-in"
  ctx.fillStyle = fade
  ctx.fillRect(0, 0, cols / scale, rows / scale)
  return ctx.getImageData(0, 0, cols, rows).data
}

/** One RGBA texel per dot. r: brightness, g: the person, b: the person plus border, a: the wordmark. */
export function sampleStage(
  cutout: Cutout,
  portrait: Box,
  letters: HTMLElement[],
  origin: DOMRect,
  grid: { cols: number; rows: number; scale: number },
  isLightInk: boolean
): Uint8Array | null {
  const { cols, rows, scale } = grid
  const boost = isLightInk ? LIGHT_INK_DETAIL_BOOST : DETAIL_BOOST
  const sampled = samplePerson(cutout, portrait.width, portrait.height)
  const text = sampleText(letters, origin, cols, rows, scale)
  if (!sampled || !text) return null
  const texels = new Uint8Array(cols * rows * 4)
  for (let i = 3; i < texels.length; i += 4) texels[i] = text[i]

  const { person, border, blurred } = sampled
  for (let y = 0; y < portrait.height; y++) {
    for (let x = 0; x < portrait.width; x++) {
      const col = x + portrait.x
      const row = y + portrait.y
      if (col < 0 || row < 0 || col >= cols || row >= rows) continue
      const from = (y * portrait.width + x) * 4
      const to = (row * cols + col) * 4
      const value = brightness(person, from)
      // lifts eyes and mouth off the skin, which the dots would otherwise flatten
      const sharp = value + (value - brightness(blurred, from)) * boost
      texels[to] = Math.max(0, Math.min(255, sharp))
      texels[to + 1] = person[from + 3]
      texels[to + 2] = border[from + 3]
    }
  }
  return texels
}
