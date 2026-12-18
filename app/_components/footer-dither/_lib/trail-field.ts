// a coarse grid over the portrait that remembers where the pointer went and how fast, fading over time
export const FIELD_COLS = 96
export const FIELD_ROWS = 48

const HEAT_KEEP = 0.95
const PUSH_KEEP = 0.91
const PUSH_GAIN = 0.05
const REST = 0.012

type Stamp = {
  x: number
  y: number
  dx: number
  dy: number
  radius: number
  width: number
  height: number
}

export function createTrailField() {
  const size = FIELD_COLS * FIELD_ROWS
  const heat = new Float32Array(size)
  const pushX = new Float32Array(size)
  const pushY = new Float32Array(size)
  const pixels = new Uint8Array(size * 4)

  const clampUnit = (v: number) => Math.max(-1, Math.min(1, v))

  return {
    pixels,
    stamp({ x, y, dx, dy, radius, width, height }: Stamp) {
      for (let i = 0; i < size; i++) {
        const cx = (((i % FIELD_COLS) + 0.5) / FIELD_COLS) * width
        const cy = ((Math.floor(i / FIELD_COLS) + 0.5) / FIELD_ROWS) * height
        const distance = Math.hypot(cx - x, cy - y) / radius
        if (distance > 2) continue
        const weight = Math.exp(-distance * distance * 2.2)
        heat[i] = Math.max(heat[i], weight)
        pushX[i] = clampUnit(pushX[i] + dx * weight * PUSH_GAIN)
        pushY[i] = clampUnit(pushY[i] + dy * weight * PUSH_GAIN)
      }
    },
    /** Fades the field by `frames` 60fps frames; returns false once it has settled. */
    decay(frames: number): boolean {
      const keepHeat = HEAT_KEEP ** frames
      const keepPush = PUSH_KEEP ** frames
      let peak = 0
      for (let i = 0; i < size; i++) {
        heat[i] *= keepHeat
        pushX[i] *= keepPush
        pushY[i] *= keepPush
        peak = Math.max(peak, heat[i], Math.abs(pushX[i]), Math.abs(pushY[i]))
      }
      const isMoving = peak > REST
      if (!isMoving) for (const layer of [heat, pushX, pushY]) layer.fill(0)
      for (let i = 0; i < size; i++) {
        pixels[i * 4] = Math.round(pushX[i] * 127) + 128
        pixels[i * 4 + 1] = Math.round(pushY[i] * 127) + 128
        pixels[i * 4 + 2] = Math.round(heat[i] * 255)
        pixels[i * 4 + 3] = 255
      }
      return isMoving
    },
  }
}
