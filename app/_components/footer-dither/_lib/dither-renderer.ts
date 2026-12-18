import { createProgram, fitCanvas } from "@/app/_lib/webgl"

import { DITHER_FRAGMENT } from "./dither-shader"
import { context2d, sampleStage, type Cutout } from "./sample-stage"
import { FIELD_COLS, FIELD_ROWS } from "./trail-field"

const MAX_DPR = 3
const DOT_PX = 0.75
// a phone's portrait is small, so it takes finer dots to hold the same face
const SMALL_STAGE_PX = 640
const SMALL_DOT_PX = 0.6
const TEXT_TONE = 0.46
const SMALL_TEXT_TONE = 0.8

export type StageParts = {
  host: HTMLElement
  portrait: HTMLElement
  letters: HTMLElement[]
}

type Rgb = [number, number, number]

// the tokens are oklch, so let a 2d canvas turn them into rgb
function toRgb(color: string): Rgb {
  const ctx = context2d(1, 1)
  if (!ctx) return [0, 0, 0]
  ctx.fillStyle = color
  ctx.fillRect(0, 0, 1, 1)
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data
  return [r / 255, g / 255, b / 255]
}

function bindTexture(gl: WebGLRenderingContext, unit: number, filter: number) {
  gl.activeTexture(gl.TEXTURE0 + unit)
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
  for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
    gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE)
  for (const name of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER])
    gl.texParameteri(gl.TEXTURE_2D, name, filter)
}

function uploadTexels(
  gl: WebGLRenderingContext,
  unit: number,
  width: number,
  height: number,
  texels: Uint8Array
) {
  const { TEXTURE_2D, RGBA, UNSIGNED_BYTE } = gl
  gl.activeTexture(gl.TEXTURE0 + unit)
  gl.texImage2D(
    TEXTURE_2D,
    0,
    RGBA,
    width,
    height,
    0,
    RGBA,
    UNSIGNED_BYTE,
    texels
  )
}

export function createDitherRenderer(
  canvas: HTMLCanvasElement,
  { host, portrait, letters }: StageParts
) {
  const program = createProgram(canvas, DITHER_FRAGMENT, {
    antialias: false,
    alpha: true,
    premultipliedAlpha: true,
  })
  if (!program) return null
  const { gl, uniform } = program
  const uReveal = uniform("uReveal")
  const uRipples = uniform("uRipples")

  bindTexture(gl, 0, gl.NEAREST)
  bindTexture(gl, 1, gl.LINEAR)
  gl.uniform1i(uniform("uStage"), 0)
  gl.uniform1i(uniform("uField"), 1)

  return {
    draw(reveal: number, ripples: Float32Array) {
      gl.uniform1f(uReveal, reveal)
      gl.uniform3fv(uRipples, ripples)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    },

    uploadField: (texels: Uint8Array) =>
      uploadTexels(gl, 1, FIELD_COLS, FIELD_ROWS, texels),

    /** Re-reads size, theme and text position; the caller must draw in the same frame, as resizing clears the canvas. */
    layout(cutout: Cutout): boolean {
      if (!canvas.clientWidth) return false
      const isSmall = canvas.clientWidth < SMALL_STAGE_PX
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR)
      fitCanvas(canvas, gl, dpr)
      // whole device pixels only: fractional dots would shimmer into uneven bands
      const dot = isSmall ? SMALL_DOT_PX : DOT_PX
      const cell = Math.max(1, Math.round(dot * dpr))
      const scale = dpr / cell
      const cols = Math.ceil(canvas.width / cell)
      const rows = Math.ceil(canvas.height / cell)
      const origin = canvas.getBoundingClientRect()
      const rect = portrait.getBoundingClientRect()
      const box = {
        x: Math.round((rect.left - origin.left) * scale),
        y: Math.round((rect.top - origin.top) * scale),
        width: Math.round(rect.width * scale),
        height: Math.round(rect.height * scale),
      }
      const style = getComputedStyle(host)
      const ink = toRgb(style.color)
      const isLightInk = ink[1] > 0.5
      const grid = { cols, rows, scale }
      const texels = sampleStage(cutout, box, letters, origin, grid, isLightInk)
      if (!texels) return false

      uploadTexels(gl, 0, cols, rows, texels)
      gl.uniform2f(uniform("uRes"), canvas.width, canvas.height)
      gl.uniform1f(uniform("uCell"), cell)
      gl.uniform2f(uniform("uGrid"), cols, rows)
      gl.uniform1f(uniform("uDpr"), dpr)
      gl.uniform2f(uniform("uPortraitY"), box.y, box.height)
      gl.uniform1f(uniform("uTextTone"), isSmall ? SMALL_TEXT_TONE : TEXT_TONE)
      gl.uniform3f(uniform("uInk"), ...ink)
      gl.uniform3f(
        uniform("uBrand"),
        ...toRgb(style.getPropertyValue("--brand"))
      )
      gl.uniform1f(uniform("uIsLightInk"), isLightInk ? 1 : 0)
      return true
    },

    destroy: () => gl.getExtension("WEBGL_lose_context")?.loseContext(),
  }
}

export type DitherRenderer = NonNullable<
  ReturnType<typeof createDitherRenderer>
>
