import gsap from "gsap"

import { prefersReducedMotion } from "@/app/_lib/webgl"

import outlineAsset from "../_assets/portrait-outline.webp"
import photoAsset from "../_assets/portrait.webp"
import { createDitherRenderer, type StageParts } from "./dither-renderer"
import { createRipples } from "./ripples"
import type { Cutout } from "./sample-stage"
import { createTrailField } from "./trail-field"

const BRUSH_PX = 95
// far enough ahead that the portrait is sampled before the footer scrolls in
const PRELOAD_MARGIN = "800px 0px"
const REVEAL = { duration: 1.6, ease: "power2.inOut" } as const

type Point = { x: number; y: number }

type BrushHandlers = {
  onMove: (point: Point) => void
  onLeave: () => void
  onPress: (point: Point) => void
}

function loadImage(src: string): Promise<HTMLImageElement> {
  const image = new Image()
  image.src = src
  return image.decode().then(() => image)
}

async function loadCutout(): Promise<Cutout> {
  const [photo, outline] = await Promise.all([
    loadImage(photoAsset.src),
    loadImage(outlineAsset.src),
    document.fonts.ready,
  ])
  return { photo, outline }
}

function findParts(canvas: HTMLCanvasElement): StageParts | null {
  const host = canvas.parentElement
  const stage = host?.parentElement
  const portrait = stage?.querySelector<HTMLElement>("[data-portrait]")
  if (!host || !stage || !portrait) return null
  const letters = gsap.utils.toArray<HTMLElement>("[data-letter]", stage)
  return { host, portrait, letters }
}

/** Calls back once, the first time `el` comes into view. */
function onceInView(
  el: Element,
  options: IntersectionObserverInit,
  callback: () => void
): () => void {
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return
    observer.disconnect()
    callback()
  }, options)
  observer.observe(el)
  return () => observer.disconnect()
}

function listenToPointer(
  canvas: HTMLCanvasElement,
  { onMove, onLeave, onPress }: BrushHandlers
): () => void {
  const area: HTMLElement = canvas.closest("footer") ?? canvas
  const controller = new AbortController()
  const { signal } = controller

  const toLocal = (event: PointerEvent): Point => {
    const rect = canvas.getBoundingClientRect()
    return { x: event.clientX - rect.left, y: event.clientY - rect.top }
  }
  const isNear = ({ x, y }: Point) =>
    x > -BRUSH_PX &&
    y > -BRUSH_PX &&
    x < canvas.clientWidth + BRUSH_PX &&
    y < canvas.clientHeight + BRUSH_PX

  area.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType === "touch") return
      const point = toLocal(event)
      if (isNear(point)) onMove(point)
      else onLeave()
    },
    { signal }
  )
  area.addEventListener("pointerleave", onLeave, { signal })
  area.addEventListener(
    "pointerdown",
    (event) => {
      const isOnControl =
        event.target instanceof Element && event.target.closest("a, button")
      const point = toLocal(event)
      if (!isOnControl && isNear(point)) onPress(point)
    },
    { signal }
  )
  return () => controller.abort()
}

function createMotion(
  canvas: HTMLCanvasElement,
  renderer: NonNullable<ReturnType<typeof createDitherRenderer>>
) {
  const field = createTrailField()
  const ripples = createRipples()
  const entrance = { reveal: prefersReducedMotion() ? 1 : 0 }
  let pointer: Point | null = null
  let travel: Point = { x: 0, y: 0 }
  let isTicking = false

  const draw = () => renderer.draw(entrance.reveal, ripples.toUniforms())

  // runs only while something moves: the entrance, a hover, a ripple, or dots drifting home
  const tick = () => {
    if (pointer) {
      const { clientWidth: width, clientHeight: height } = canvas
      const { x: dx, y: dy } = travel
      field.stamp({ ...pointer, dx, dy, radius: BRUSH_PX, width, height })
      travel = { x: 0, y: 0 }
    }
    const isFieldMoving = field.decay(gsap.ticker.deltaRatio(60))
    renderer.uploadField(field.pixels)
    draw()
    if (isFieldMoving || ripples.isActive() || gsap.isTweening(entrance)) return
    gsap.ticker.remove(tick)
    isTicking = false
  }
  const wake = () => {
    if (isTicking) return
    isTicking = true
    gsap.ticker.add(tick)
  }

  field.decay(0)
  renderer.uploadField(field.pixels)

  return {
    draw,
    reveal() {
      gsap.to(entrance, { reveal: 1, ...REVEAL })
      wake()
    },
    onMove(next: Point) {
      if (pointer)
        travel = {
          x: travel.x + next.x - pointer.x,
          y: travel.y + next.y - pointer.y,
        }
      pointer = next
      wake()
    },
    onLeave() {
      pointer = null
    },
    onPress({ x, y }: Point) {
      ripples.start(x, y)
      wake()
    },
    stop() {
      gsap.ticker.remove(tick)
      gsap.killTweensOf(entrance)
      ripples.stop()
    },
  }
}

/** Draws the stage's portrait and wordmark as dots; calls `onReady` on the first drawn frame and `onFail` when WebGL can't. */
export function startDither(
  canvas: HTMLCanvasElement,
  { onReady, onFail }: { onReady: () => void; onFail: () => void }
): (() => void) | null {
  const parts = findParts(canvas)
  const renderer = parts && createDitherRenderer(canvas, parts)
  if (!parts || !renderer) {
    onFail()
    return null
  }
  const motion = createMotion(canvas, renderer)
  const cleanups = [motion.stop]
  let isStopped = false

  const run = (cutout: Cutout) => {
    const layout = () => {
      if (!renderer.layout(cutout)) return
      motion.draw()
      onReady()
    }
    const resize = new ResizeObserver(layout)
    resize.observe(canvas)
    // the wordmark refits itself to the width, a step after the stage resizes
    const wordmark = parts.letters[0]?.closest("[data-wordmark]")
    if (wordmark) resize.observe(wordmark)
    // Lenis toggles its own classes on <html> as every scroll starts and stops, and a re-sample costs tens of milliseconds
    const root = document.documentElement
    let isDark = root.classList.contains("dark")
    const theme = new MutationObserver(() => {
      if (root.classList.contains("dark") === isDark) return
      isDark = !isDark
      layout()
    })
    theme.observe(root, { attributeFilter: ["class"] })
    cleanups.push(
      () => resize.disconnect(),
      () => theme.disconnect()
    )
    if (prefersReducedMotion()) return
    cleanups.push(
      onceInView(canvas, { threshold: 0.3 }, motion.reveal),
      listenToPointer(canvas, motion)
    )
  }

  const load = () =>
    loadCutout().then(
      (cutout) => {
        if (!isStopped) run(cutout)
      },
      () => {
        if (!isStopped) onFail()
      }
    )
  cleanups.push(onceInView(canvas, { rootMargin: PRELOAD_MARGIN }, load))
  canvas.addEventListener("webglcontextlost", () => {
    if (!isStopped) onFail()
  })

  return () => {
    isStopped = true
    for (const cleanup of cleanups) cleanup()
    renderer.destroy()
  }
}
