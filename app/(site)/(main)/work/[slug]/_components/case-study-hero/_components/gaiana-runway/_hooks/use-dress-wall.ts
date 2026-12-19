"use client"

// runs Gaiana's WebGL dress wall: builds the photo atlas, drives the rising columns and their entrance, and follows the pointer for the spotlight and the sway.

import { useCallback } from "react"
import gsap from "gsap"

import {
  COLUMN_COUNT,
  PER_COLUMN,
  PHOTO,
  PRODUCT_COUNT,
  SURFACE,
  loopPhase,
  loopSeconds,
  productSrc,
  wallLayout,
} from "../_lib/wall"
import type { WallLayout } from "../_lib/wall"
import { ATLAS_COLS, ATLAS_ROWS, WALL_FRAGMENT } from "../_lib/wall-shader"
import {
  createProgram,
  fitCanvas,
  prefersReducedMotion,
  useWebGL,
} from "@/app/_lib/webgl"
import type { Program } from "@/app/_lib/webgl"

const MAX_DPR = 2
const HOVER_SPEED = 0.25
const SPEED_EASE_S = 1.2
const FOLLOW = 0.16
const FOCUS_FOLLOW = 0.08
const SWAY_DECAY = 0.94
const SWAY_PER_PX = 0.012
const ENTER_S = 1.8
const ENTER_STAGGER_S = 0.1

// one clock for every wall, so a teaser handing off to the page hero carries its columns over unmoved
let sharedElapsed = 0

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.decoding = "async"
    image.onload = () => resolve(image)
    image.onerror = reject
    image.src = src
  })
}

// kept once built, so a hero carried over to the next page draws its wall at once
let builtAtlas: HTMLCanvasElement | null = null

async function buildAtlas(): Promise<HTMLCanvasElement> {
  const images = await Promise.all(
    Array.from({ length: PRODUCT_COUNT }, (_, i) => loadImage(productSrc(i)))
  )
  const atlas = document.createElement("canvas")
  atlas.width = ATLAS_COLS * PHOTO.width
  atlas.height = ATLAS_ROWS * PHOTO.height
  const context = atlas.getContext("2d")
  images.forEach((image, i) => {
    context?.drawImage(
      image,
      (i % ATLAS_COLS) * PHOTO.width,
      Math.floor(i / ATLAS_COLS) * PHOTO.height,
      PHOTO.width,
      PHOTO.height
    )
  })
  builtAtlas = atlas
  return atlas
}

function uploadAtlas({ gl, uniform }: Program, atlas: HTMLCanvasElement) {
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, atlas)
  gl.uniform1i(uniform("uAtlas"), 0)
  gl.uniform2f(uniform("uAtlasTexel"), 0.5 / atlas.width, 0.5 / atlas.height)
}

function surfaceRgb(): [number, number, number] {
  const hex = Number.parseInt(SURFACE.slice(1), 16)
  return [(hex >> 16) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255]
}

type WallOptions = { hasIntro: boolean; onUnavailable: () => void }

// the hero sets data-entering when its entrance should start; the wall waits for its photos too
function playEntrance(reveal: Float32Array, cols: number) {
  const columns = Array.from(reveal, (_, c) => ({ c, value: 0 }))
  return gsap.to(columns, {
    value: 1,
    duration: ENTER_S,
    ease: "expo.out",
    stagger: (i) => Math.abs(i - (cols - 1) / 2) * ENTER_STAGGER_S,
    onUpdate: () => columns.forEach(({ c, value }) => (reveal[c] = value)),
  })
}

function startWall(
  canvas: HTMLCanvasElement,
  { hasIntro, onUnavailable }: WallOptions
): (() => void) | null {
  const root = canvas.closest<HTMLElement>("[data-gaiana-root]")
  const program = createProgram(canvas, WALL_FRAGMENT, {
    antialias: false,
    alpha: false,
  })
  if (!root || !program) return null
  const { gl, uniform } = program
  const isStill = prefersReducedMotion()

  const state = { speed: 1, elapsed: sharedElapsed, focus: 0, sway: 0 }
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
  let isInside = false
  let isReady = false
  let isVisible = true
  let isStopped = false
  let frame = 0
  let last = performance.now()
  let layout: WallLayout = wallLayout(window.innerWidth, root.clientWidth)
  const offsets = new Float32Array(COLUMN_COUNT)
  const reveal = new Float32Array(COLUMN_COUNT).fill(
    hasIntro && !isStill ? 0 : 1
  )
  let entrance: gsap.core.Tween | null = null

  gl.uniform3f(uniform("uSurface"), ...surfaceRgb())

  // sized on resize, not per frame: reading the canvas size each frame would lay the page out each frame
  let canvasScale = 1
  const fit = () => {
    fitCanvas(canvas, gl, Math.min(window.devicePixelRatio || 1, MAX_DPR))
    canvasScale = canvas.width / Math.max(1, canvas.clientWidth)
  }
  fit()
  const resize = new ResizeObserver(() => {
    layout = wallLayout(window.innerWidth, root.clientWidth)
    fit()
  })
  resize.observe(root)
  resize.observe(canvas)

  const visibility = new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting
    if (isVisible && isReady && !frame) frame = requestAnimationFrame(draw)
  })
  visibility.observe(root)

  function setSpeed(speed: number) {
    gsap.to(state, { speed, duration: SPEED_EASE_S, ease: "sine.out" })
  }

  function handleMove(event: PointerEvent) {
    if (event.pointerType === "touch") return
    const box = root!.getBoundingClientRect()
    const x = event.clientX - box.left
    const y = event.clientY - box.top
    if (!isInside) {
      pointer.x = x
      pointer.y = y
    }
    state.sway = Math.min(
      1,
      state.sway + Math.hypot(x - pointer.tx, y - pointer.ty) * SWAY_PER_PX
    )
    pointer.tx = x
    pointer.ty = y
    isInside = true
  }

  function handleEnter(event: PointerEvent) {
    if (event.pointerType !== "touch") setSpeed(HOVER_SPEED)
  }

  function handleLeave() {
    isInside = false
    setSpeed(1)
  }

  root.addEventListener("pointermove", handleMove)
  root.addEventListener("pointerenter", handleEnter)
  root.addEventListener("pointerleave", handleLeave)

  function draw(now: number) {
    frame = 0
    if (!isVisible) return
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    if (!isStill) state.elapsed += dt * state.speed
    sharedElapsed = state.elapsed
    if (!entrance && reveal[0] < 1 && root!.dataset.entering === "true")
      entrance = playEntrance(reveal, layout.cols)

    const pitchY = layout.cellH + layout.gap
    for (let c = 0; c < offsets.length; c++) {
      const progress = (state.elapsed / loopSeconds(c) + loopPhase(c)) % 1
      offsets[c] = progress * PER_COLUMN * pitchY
    }

    pointer.x += (pointer.tx - pointer.x) * FOLLOW
    pointer.y += (pointer.ty - pointer.y) * FOLLOW
    state.focus += ((isInside ? 1 : 0) - state.focus) * FOCUS_FOLLOW
    state.sway = isStill ? 0 : state.sway * SWAY_DECAY

    gl.uniform2f(uniform("uRes"), canvas.width, canvas.height)
    gl.uniform1f(uniform("uDpr"), canvasScale)
    gl.uniform1f(uniform("uCols"), layout.cols)
    gl.uniform1f(uniform("uMargin"), layout.margin)
    gl.uniform1f(uniform("uGap"), layout.gap)
    gl.uniform1f(uniform("uColW"), layout.colW)
    gl.uniform1f(uniform("uCellH"), layout.cellH)
    gl.uniform1fv(uniform("uOffsets"), offsets)
    gl.uniform1fv(uniform("uReveal"), reveal)
    gl.uniform2f(uniform("uPointer"), pointer.x, pointer.y)
    gl.uniform1f(uniform("uFocus"), state.focus)
    gl.uniform1f(uniform("uSway"), state.sway)
    gl.uniform1f(uniform("uTime"), now / 1000)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)

    frame = requestAnimationFrame(draw)
  }

  function showWall(atlas: HTMLCanvasElement) {
    if (isStopped || !program) return
    uploadAtlas(program, atlas)
    isReady = true
    root!.dataset.wall = "gl"
    last = performance.now()
    frame = requestAnimationFrame(draw)
  }

  if (builtAtlas) showWall(builtAtlas)
  else
    buildAtlas()
      .then(showWall)
      .catch(() => {
        if (!isStopped) onUnavailable()
      })

  return () => {
    isStopped = true
    cancelAnimationFrame(frame)
    resize.disconnect()
    visibility.disconnect()
    root.removeEventListener("pointermove", handleMove)
    root.removeEventListener("pointerenter", handleEnter)
    root.removeEventListener("pointerleave", handleLeave)
    gsap.killTweensOf(state)
    entrance?.kill()
    delete root.dataset.wall
  }
}

export function useDressWall(
  isEnabled: boolean,
  hasIntro: boolean,
  onUnavailable: () => void
) {
  const start = useCallback(
    (canvas: HTMLCanvasElement) => {
      if (!isEnabled) return null
      const stop = startWall(canvas, { hasIntro, onUnavailable })
      if (!stop) onUnavailable()
      return stop
    },
    [isEnabled, hasIntro, onUnavailable]
  )
  return useWebGL(start)
}
