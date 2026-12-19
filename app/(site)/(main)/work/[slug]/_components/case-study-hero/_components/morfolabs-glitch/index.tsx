"use client"

// Morfolabs' hero: its wordmark over a row of its service illustrations on the site's navy, the whole frame run through the footer's square-grid glitch.

import gsap from "gsap"

import { useHeroEnter } from "../../_hooks/use-hero-enter"
import {
  createProgram,
  fitCanvas,
  prefersReducedMotion,
  useWebGL,
} from "@/app/_lib/webgl"
import { LOGOMARK, LOGOTYPE } from "./_lib/logotype"
import {
  createOrnaments,
  ORNAMENT_UNITS,
  playOrnaments,
  type Ornament,
} from "./_lib/ornaments"

const NAVY = "#0d152f"
// how much further the wordmark's coloured copies drift out from their resting offset, in its own units
const SHADOW_SPREAD = 16
const WORD_WIDTH_RATIO = 0.26
// on narrow heroes the ratio alone shrinks the logo to a sliver, so it grows towards this width instead
const WORD_MIN_WIDTH = 320
const WORD_MAX_WIDTH_RATIO = 0.78
const WORD_MAX_HEIGHT_RATIO = 0.7
// the ornament row spans the wordmark's width; gaps are a fraction of one icon
const ORNAMENT_GAP = 0.4
const ROW_GAP = 0.9
const MARK_TO_WORD = 1.5
// intro rises, as fractions of the element's own height
const MARK_RISE = 0.45
const MARK_EXIT = -0.6
const WORD_RISE = 0.5
const ICON_RISE = 0.4

// gentler than the footer's GridDistortion: it spans the whole hero, so a small nudge and a faint colour split read as enough
const GRID_ROWS = 12
const MOUSE_RADIUS = 0.12
const STRENGTH = 0.05
const RELAXATION = 0.9
// offsets travel to the GPU as bytes, so they are clamped to this range
const OFFSET_RANGE = 3

const FRAGMENT = `
precision mediump float;
uniform sampler2D uScene;
uniform sampler2D uData;
uniform vec2 uRes;

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 offset = (texture2D(uData, uv).rg * 255.0 - 128.0) / 127.0 * ${OFFSET_RANGE.toFixed(1)};
  vec2 distortion = 0.01 * offset;
  float aberration = 1.0 + length(offset) * 0.6;
  float r = texture2D(uScene, uv - distortion * aberration).r;
  float g = texture2D(uScene, uv - distortion * 0.8 * aberration).g;
  float b = texture2D(uScene, uv - distortion * 0.6 * aberration).b;
  gl_FragColor = vec4(r, g, b, 1.0);
}
`

type Shadows = { lime: number; cyan: number }
// one value per intro layer; the settled hero is mark 0, shadow 1, word 1, every icon 1
type Intro = {
  mark: number
  markY: number
  shadow: number
  word: number
  wordY: number
  icons: { alpha: number; y: number }[]
}
type Rect = { x: number; y: number; width: number; height: number }
type Layout = { word: Rect & { scale: number }; row: Rect; icon: number }

function layout(width: number, height: number): Layout {
  const wordWidth = Math.min(
    Math.max(
      width * WORD_WIDTH_RATIO,
      Math.min(WORD_MIN_WIDTH, width * WORD_MAX_WIDTH_RATIO)
    ),
    ((height * WORD_MAX_HEIGHT_RATIO) / LOGOTYPE.height) * LOGOTYPE.width
  )
  const scale = wordWidth / LOGOTYPE.width
  const wordHeight = LOGOTYPE.height * scale
  const icon = wordWidth / (5 + 4 * ORNAMENT_GAP)
  const gap = wordHeight * ROW_GAP
  const top = (height - wordHeight - gap - icon) / 2
  const x = (width - wordWidth) / 2
  return {
    word: { x, y: top, width: wordWidth, height: wordHeight, scale },
    row: { x, y: top + wordHeight + gap, width: wordWidth, height: icon },
    icon,
  }
}

type WordPaths = { base: Path2D[]; lime: Path2D[]; cyan: Path2D[] }

function drawWord(
  ctx: CanvasRenderingContext2D,
  word: Layout["word"],
  paths: WordPaths,
  shadows: Shadows,
  intro: Intro,
  dpr: number
) {
  const dy = intro.wordY * word.height
  ctx.globalAlpha = intro.word
  const layers = [
    { fill: "#9CE307", dx: shadows.lime, paths: paths.lime },
    { fill: "#08EFD4", dx: shadows.cyan, paths: paths.cyan },
    { fill: "#ffffff", dx: 0, paths: paths.base },
  ]
  for (const layer of layers) {
    ctx.setTransform(
      word.scale * dpr,
      0,
      0,
      word.scale * dpr,
      (word.x + layer.dx * word.scale) * dpr,
      (word.y + dy) * dpr
    )
    ctx.fillStyle = layer.fill
    for (const path of layer.paths) ctx.fill(path)
  }
  ctx.globalAlpha = 1
}

type MarkPaths = { lime: Path2D; cyan: Path2D; white: Path2D }

// the white O first, then its coloured copies slide out from under it, as on Morfolabs' own intro
function drawMark(
  ctx: CanvasRenderingContext2D,
  word: Layout["word"],
  paths: MarkPaths,
  intro: Intro,
  dpr: number
) {
  if (intro.mark <= 0) return
  const height = word.height * MARK_TO_WORD
  const scale = height / LOGOMARK.height
  const x = word.x + (word.width - LOGOMARK.width * scale) / 2
  const y = word.y + (word.height - height) / 2 + intro.markY * height
  const tuck = LOGOMARK.tuck * (1 - intro.shadow)
  const layers = [
    { path: paths.lime, fill: "#A2E907", dx: tuck, alpha: intro.shadow },
    { path: paths.cyan, fill: "#08F5DA", dx: -tuck, alpha: intro.shadow },
    { path: paths.white, fill: "#ffffff", dx: 0, alpha: 1 },
  ]
  for (const layer of layers) {
    ctx.globalAlpha = intro.mark * layer.alpha
    ctx.setTransform(
      scale * dpr,
      0,
      0,
      scale * dpr,
      (x + layer.dx * scale) * dpr,
      y * dpr
    )
    ctx.fillStyle = layer.fill
    ctx.fill(layer.path)
  }
  ctx.globalAlpha = 1
}

// the ornament row is redrawn on its own small canvas so a moving icon only re-uploads that strip
function stripRect(row: Rect, dpr: number, canvas: HTMLCanvasElement): Rect {
  const x = Math.max(0, Math.floor(row.x * dpr))
  const y = Math.max(0, Math.floor(row.y * dpr))
  return {
    x,
    y,
    width: Math.min(canvas.width - x, Math.ceil(row.width * dpr) + 1),
    height: Math.min(
      canvas.height - y,
      Math.ceil(row.height * (1 + ICON_RISE) * dpr) + 1
    ),
  }
}

function drawStrip(
  ctx: CanvasRenderingContext2D,
  ornaments: Ornament[],
  { row, icon }: Layout,
  strip: Rect,
  intro: Intro,
  dpr: number
) {
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.globalAlpha = 1
  ctx.fillStyle = NAVY
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height)
  const scale = (icon / ORNAMENT_UNITS) * dpr
  ornaments.forEach((ornament, i) => {
    const { alpha, y } = intro.icons[i]
    if (alpha <= 0) return
    ctx.save()
    ctx.setTransform(
      scale,
      0,
      0,
      scale,
      (row.x + i * icon * (1 + ORNAMENT_GAP)) * dpr - strip.x,
      (row.y + y * icon) * dpr - strip.y
    )
    ctx.beginPath()
    ctx.rect(0, 0, ORNAMENT_UNITS, ORNAMENT_UNITS)
    ctx.clip()
    ornament.draw(ctx)
    // icons set their own alpha while drawing, so the fade is a navy veil over the settled icon
    ctx.globalAlpha = 1 - alpha
    ctx.fillStyle = NAVY
    ctx.fillRect(0, 0, ORNAMENT_UNITS, ORNAMENT_UNITS)
    ctx.restore()
  })
}

function settledIntro(count: number): Intro {
  return {
    mark: 0,
    markY: 0,
    shadow: 1,
    word: 1,
    wordY: 0,
    icons: Array.from({ length: count }, () => ({ alpha: 1, y: 0 })),
  }
}

function hiddenIntro(count: number): Intro {
  return {
    mark: 0,
    markY: MARK_RISE,
    shadow: 0,
    word: 0,
    wordY: WORD_RISE,
    icons: Array.from({ length: count }, () => ({ alpha: 0, y: ICON_RISE })),
  }
}

function playIntro(
  intro: Intro,
  onUpdate: () => void,
  onComplete: () => void
): gsap.core.Timeline {
  return gsap
    .timeline({ onUpdate, onComplete })
    .to(intro, { mark: 1, markY: 0, duration: 1, ease: "power4.out" }, 0.3)
    .to(intro, { shadow: 1, duration: 0.6, ease: "power3.out" }, ">-0.3")
    .to(
      intro,
      { mark: 0, markY: MARK_EXIT, duration: 0.5, ease: "power2.inOut" },
      ">+0.3"
    )
    .to(
      intro,
      { word: 1, wordY: 0, duration: 0.6, ease: "power3.out" },
      "<+0.1"
    )
    .to(
      intro.icons,
      { alpha: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.12 },
      ">-0.25"
    )
}

function texture(gl: WebGLRenderingContext, unit: number, filter: number) {
  const tex = gl.createTexture()
  gl.activeTexture(gl.TEXTURE0 + unit)
  gl.bindTexture(gl.TEXTURE_2D, tex)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  return tex
}

// the grid of offsets the pointer pushes around; each cell eases back to rest every frame
function createGrid(aspect: number) {
  const rows = GRID_ROWS
  const cols = Math.max(2, Math.round(rows * aspect))
  const offsets = new Float32Array(2 * cols * rows)
  const bytes = new Uint8Array(4 * cols * rows)

  function step(pointer: { x: number; y: number; vx: number; vy: number }) {
    for (let i = 0; i < offsets.length; i++) offsets[i] *= RELAXATION
    const px = cols * pointer.x
    const py = rows * pointer.y
    const reach = rows * MOUSE_RADIUS
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        const dist = Math.hypot(px - i, py - j)
        if (dist >= reach) continue
        const power = Math.min(reach / dist, 10)
        const k = 2 * (i + cols * j)
        offsets[k] += STRENGTH * 100 * pointer.vx * power
        offsets[k + 1] -= STRENGTH * 100 * pointer.vy * power
      }
    }
    for (let c = 0; c < cols * rows; c++) {
      for (let a = 0; a < 2; a++) {
        const v = Math.max(-1, Math.min(1, offsets[2 * c + a] / OFFSET_RANGE))
        bytes[4 * c + a] = 128 + Math.round(v * 127)
      }
    }
  }

  return { cols, rows, bytes, step }
}

function startGlitch(
  canvas: HTMLCanvasElement,
  hasIntro: boolean
): (() => void) | null {
  const hero = canvas.closest<HTMLElement>("[data-hero-block]")
  const program = createProgram(canvas, FRAGMENT, {
    antialias: false,
    alpha: false,
  })
  const sceneCtx = document.createElement("canvas").getContext("2d")
  const stripCtx = document.createElement("canvas").getContext("2d")
  if (!hero || !program || !sceneCtx || !stripCtx) return null
  const scene: CanvasRenderingContext2D = sceneCtx
  const strip: CanvasRenderingContext2D = stripCtx
  const { gl, uniform } = program
  const isStill = prefersReducedMotion()
  const paths: WordPaths = {
    base: LOGOTYPE.base.map((d) => new Path2D(d)),
    lime: LOGOTYPE.lime.map((d) => new Path2D(d)),
    cyan: LOGOTYPE.cyan.map((d) => new Path2D(d)),
  }
  const markPaths: MarkPaths = {
    lime: new Path2D(LOGOMARK.lime),
    cyan: new Path2D(LOGOMARK.cyan),
    white: new Path2D(LOGOMARK.white),
  }
  const ornaments = createOrnaments()
  const shadows: Shadows = { lime: 0, cyan: 0 }
  const isIntro = hasIntro && !isStill
  const intro = isIntro
    ? hiddenIntro(ornaments.length)
    : settledIntro(ornaments.length)
  const pointer = { x: -1, y: -1, vx: 0, vy: 0, isOverWord: false }
  let grid = createGrid(1)
  let frame = 0
  let isVisible = true
  let isSceneDirty = true
  let isStripDirty = true
  let glitch: gsap.core.Timeline | null = null
  let loops: gsap.core.Timeline[] = []
  let isSettled = !isIntro
  const startLoops = () => {
    isSettled = true
    if (isStill) return
    loops = playOrnaments(ornaments, () => {
      isStripDirty = true
    })
    for (const tl of loops) tl.paused(!isVisible)
  }
  const introTl = isIntro
    ? playIntro(
        intro,
        () => {
          isSceneDirty = true
        },
        startLoops
      )
    : null
  if (!isIntro) startLoops()

  const sceneTex = texture(gl, 0, gl.LINEAR)
  const dataTex = texture(gl, 1, gl.NEAREST)
  gl.uniform1i(uniform("uScene"), 0)
  gl.uniform1i(uniform("uData"), 1)
  const uRes = uniform("uRes")

  // kept from the last resize: reading the canvas size each frame would lay the page out each frame
  let width = Math.max(1, canvas.clientWidth)
  let height = Math.max(1, canvas.clientHeight)
  const dpr = () => canvas.width / width
  const currentLayout = () => layout(width, height)

  function resize() {
    width = Math.max(1, canvas.clientWidth)
    height = Math.max(1, canvas.clientHeight)
    fitCanvas(canvas, gl, Math.min(window.devicePixelRatio || 1, 2))
    scene.canvas.width = canvas.width
    scene.canvas.height = canvas.height
    grid = createGrid(width / height)
    isSceneDirty = true
    render()
  }

  // the 2D canvases are top-down, GL textures bottom-up; the offset grid is already bottom-up
  function uploadScene() {
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, sceneTex)
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
    if (isSceneDirty) {
      scene.setTransform(1, 0, 0, 1, 0, 0)
      scene.fillStyle = NAVY
      scene.fillRect(0, 0, scene.canvas.width, scene.canvas.height)
      const { word } = currentLayout()
      drawMark(scene, word, markPaths, intro, dpr())
      drawWord(scene, word, paths, shadows, intro, dpr())
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        scene.canvas
      )
      isSceneDirty = false
      isStripDirty = true
    }
    if (!isStripDirty) return
    const rect = stripRect(currentLayout().row, dpr(), canvas)
    if (rect.width <= 0 || rect.height <= 0) return
    if (strip.canvas.width !== rect.width) strip.canvas.width = rect.width
    if (strip.canvas.height !== rect.height) strip.canvas.height = rect.height
    drawStrip(strip, ornaments, currentLayout(), rect, intro, dpr())
    gl.texSubImage2D(
      gl.TEXTURE_2D,
      0,
      rect.x,
      canvas.height - rect.y - rect.height,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      strip.canvas
    )
    isStripDirty = false
  }

  function render() {
    uploadScene()
    grid.step(pointer)
    pointer.vx = 0
    pointer.vy = 0
    gl.activeTexture(gl.TEXTURE1)
    gl.bindTexture(gl.TEXTURE_2D, dataTex)
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false)
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      grid.cols,
      grid.rows,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      grid.bytes
    )
    gl.uniform2f(uRes, canvas.width, canvas.height)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
  }

  function loop() {
    render()
    if (isVisible) frame = requestAnimationFrame(loop)
  }

  // the wordmark's coloured copies drift apart, then ease back to rest
  function playGlitch() {
    if (glitch?.isActive()) return
    const markDirty = () => {
      isSceneDirty = true
      if (isStill) render()
    }
    glitch = gsap
      .timeline({ onUpdate: markDirty })
      .to(shadows, {
        lime: -SHADOW_SPREAD,
        cyan: SHADOW_SPREAD,
        duration: 0.25,
        ease: "power2.inOut",
      })
      .to(shadows, { lime: 0, cyan: 0, duration: 0.8, ease: "expo.out" })
  }

  function handleMove(event: PointerEvent) {
    if (event.pointerType !== "mouse") return
    const rect = canvas.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = 1 - (event.clientY - rect.top) / rect.height
    if (pointer.x >= 0) {
      pointer.vx = x - pointer.x
      pointer.vy = y - pointer.y
    }
    pointer.x = x
    pointer.y = y
    const { word } = layout(rect.width, rect.height)
    const wx = event.clientX - rect.left - word.x
    const wy = event.clientY - rect.top - word.y
    const isOverWord =
      wx >= 0 && wy >= 0 && wx <= word.width && wy <= word.height
    if (isSettled && isOverWord && !pointer.isOverWord) playGlitch()
    pointer.isOverWord = isOverWord
  }

  function handleLeave() {
    Object.assign(pointer, { x: -1, y: -1, vx: 0, vy: 0, isOverWord: false })
  }

  const resizeObserver = new ResizeObserver(resize)
  resizeObserver.observe(canvas)
  hero.addEventListener("pointermove", handleMove)
  hero.addEventListener("pointerleave", handleLeave)
  const visibility = new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting && !isStill
    for (const tl of loops) tl.paused(!isVisible)
    cancelAnimationFrame(frame)
    if (isVisible) frame = requestAnimationFrame(loop)
  })
  visibility.observe(canvas)

  return () => {
    introTl?.kill()
    glitch?.kill()
    for (const tl of loops) tl.kill()
    cancelAnimationFrame(frame)
    resizeObserver.disconnect()
    visibility.disconnect()
    hero.removeEventListener("pointermove", handleMove)
    hero.removeEventListener("pointerleave", handleLeave)
    gl.getExtension("WEBGL_lose_context")?.loseContext()
  }
}

const startWithIntro = (canvas: HTMLCanvasElement) => startGlitch(canvas, true)
const startSettled = (canvas: HTMLCanvasElement) => startGlitch(canvas, false)
// a teaser waits on the plain navy until it scrolls into view
const startWaiting = () => null

export function MorfolabsGlitch({
  title,
  as: Title,
}: {
  title: string
  as: "h1" | "h2"
}) {
  const { ref, hasIntro, isEntering } = useHeroEnter<HTMLHeadingElement>(
    Title === "h1"
  )
  const start = !isEntering
    ? startWaiting
    : hasIntro
      ? startWithIntro
      : startSettled
  const hostRef = useWebGL(start)
  return (
    <div className="absolute inset-0" style={{ background: NAVY }}>
      <div ref={hostRef} aria-hidden className="absolute inset-0" />
      <Title ref={ref} className="sr-only">
        {title}
      </Title>
    </div>
  )
}
