"use client"

// ABI's hero: a soft blue WebGL gradient after the live site's, with the association's mark drawn in WebGL at the centre.

import { useEffect, useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import { Oswald } from "next/font/google"

import { CONTENT_COLUMN } from "@/app/_lib/page-grid"
import { cn } from "@/lib/utils"

import { useHeroEnter } from "../_hooks/use-hero-enter"
import {
  createProgram,
  fitCanvas,
  prefersReducedMotion,
  useWebGL,
} from "@/app/_lib/webgl"
import { isHeroHandoff } from "../../../_lib/hero-handoff"

const oswald = Oswald({ subsets: ["latin"], weight: ["400", "500", "700"] })

const GRADIENT_SCALE = 0.5
const LOGO_ASPECT = 823 / 588
const BRAND_WORD = "Blockchain"
const GRADIENT_FADE_S = 1.6
const GRAIN_ALPHA = 15
const GRAIN_REFRESH_MS = 2000

// tall blue streaks drifting over near-white, kept clear around the centre where the mark sits
const GRADIENT_FRAGMENT = `
precision mediump float;
uniform vec2 uRes;
uniform float uTime;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float streak(vec2 p, vec2 c, vec2 s) {
  vec2 d = (p - c) / s;
  return exp(-dot(d, d));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * aspect, uv.y);
  float t = uTime * 0.06;
  p += 0.18 * vec2(noise(p * 1.4 + t), noise(p * 1.4 - t + 7.0)) - 0.09;

  float a = streak(p, vec2(aspect * (0.2 + 0.06 * sin(t * 1.7)), 0.8 + 0.1 * cos(t * 1.1)), vec2(0.24, 0.62));
  float b = streak(p, vec2(aspect * (0.98 + 0.05 * cos(t * 1.3)), 0.75), vec2(0.22, 0.55));
  float c = streak(p, vec2(aspect * (0.08 + 0.06 * sin(t)), 0.02), vec2(0.3, 0.3));
  float d = streak(p, vec2(aspect * (0.72 + 0.05 * sin(t * 0.9)), 0.0), vec2(0.3, 0.22));
  float field = a + 0.9 * b + 0.6 * c + 0.7 * d;
  float clearing = smoothstep(0.12, 0.55, length((uv - 0.5) * vec2(aspect, 1.0)));
  field *= mix(0.25, 1.0, clearing);

  vec3 base = vec3(0.969, 0.973, 0.98);
  vec3 mist = vec3(0.78, 0.93, 1.0);
  vec3 light = vec3(0.55, 0.72, 0.98);
  vec3 deep = vec3(0.13, 0.35, 0.95);
  vec3 col = mix(base, mist, smoothstep(0.02, 0.25, field));
  col = mix(col, light, smoothstep(0.2, 0.6, field));
  col = mix(col, deep, smoothstep(0.55, 1.1, field));
  col += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) * 0.035;
  gl_FragColor = vec4(col, 1.0);
}
`

// two interlocked rings; blue passes over grey at the top crossing, under it at the bottom one
const LOGO_FRAGMENT = `
precision mediump float;
uniform vec2 uRes;
uniform float uReveal;

const float OUTER = 0.495;
const float INNER = 0.303;
const vec2 BLUE_C = vec2(0.497, 0.5);
const vec2 GREY_C = vec2(0.898, 0.5);

float band(vec2 p, vec2 c, float aa) {
  float d = length(p - c);
  return smoothstep(INNER - aa, INNER + aa, d) * (1.0 - smoothstep(OUTER - aa, OUTER + aa, d));
}
float edgeGap(vec2 p, vec2 c, float width) {
  float d = length(p - c);
  float outside = max(INNER - d, d - OUTER);
  return step(0.0, outside) * (1.0 - step(width, outside));
}
// drawn clockwise around the ring, starting from a point on it
float sweep(vec2 p, vec2 c, vec2 start, float reveal) {
  if (reveal >= 1.0) return 1.0;
  vec2 d = p - c;
  vec2 s = start - c;
  float t = fract((atan(d.x, d.y) - atan(s.x, s.y)) / 6.28318);
  return 1.0 - smoothstep(reveal - 0.02, reveal, t);
}
float depth(vec2 p, vec2 c) {
  return clamp((length(p - c) - INNER) / (OUTER - INNER), 0.0, 1.0);
}

void main() {
  vec2 p = gl_FragCoord.xy / uRes.y;
  float aa = 1.2 / uRes.y;
  float mid = (OUTER + INNER) * 0.5;
  float apart = (GREY_C.x - BLUE_C.x) * 0.5;
  // the rings cross above and below the midpoint: blue starts from the lower crossing, grey from the upper
  float rise = sqrt(mid * mid - apart * apart);
  float blueShown = sweep(p, BLUE_C, vec2(BLUE_C.x + apart, BLUE_C.y - rise), uReveal);
  float greyShown = sweep(p, GREY_C, vec2(BLUE_C.x + apart, BLUE_C.y + rise), uReveal);
  float blueRing = band(p, BLUE_C, aa) * blueShown;
  float greyRing = band(p, GREY_C, aa) * greyShown;

  vec3 blue = mix(vec3(0.0, 0.27, 1.0), vec3(0.23, 0.49, 0.88), smoothstep(0.35, 0.75, depth(p, BLUE_C)));
  blue = mix(blue, vec3(0.08, 0.36, 0.62), smoothstep(0.1, -0.5, p.x - BLUE_C.x + p.y - BLUE_C.y) * 0.55);
  vec3 grey = mix(vec3(0.71, 0.75, 0.8), vec3(0.47, 0.55, 0.6), smoothstep(0.35, 0.8, depth(p, GREY_C)));
  grey = mix(grey, vec3(0.62, 0.67, 0.68), smoothstep(0.0, -0.4, p.x - GREY_C.x) * 0.5);

  bool isBlueOnTop = p.y > 0.5;
  float gapWidth = 0.035;
  if (isBlueOnTop) greyRing *= 1.0 - edgeGap(p, BLUE_C, gapWidth) * blueShown;
  else blueRing *= 1.0 - edgeGap(p, GREY_C, gapWidth) * greyShown;

  vec3 col = isBlueOnTop ? mix(grey, blue, blueRing) : mix(blue, grey, greyRing);
  float alpha = max(blueRing, greyRing);
  gl_FragColor = vec4(col * alpha, alpha);
}
`

// one clock for every gradient, so a hero carried over to the next page keeps its streaks where they were
let gradientStartedAt: number | null = null

function startGradient(canvas: HTMLCanvasElement): (() => void) | null {
  const program = createProgram(canvas, GRADIENT_FRAGMENT, {
    antialias: false,
    alpha: false,
  })
  if (!program) return null
  const { gl, uniform } = program
  const uRes = uniform("uRes")
  const uTime = uniform("uTime")
  const isStill = prefersReducedMotion()
  const startedAt = (gradientStartedAt ??= performance.now())
  let frame = 0
  let isVisible = true
  // the streaks fade up over the plain surface; a "next project" arrival keeps them as they were
  const fade =
    isStill || isHeroHandoff()
      ? null
      : gsap.fromTo(
          canvas,
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: GRADIENT_FADE_S, ease: "power2.out" }
        )

  // sized on resize: reading the canvas size each frame would lay the page out each frame
  fitCanvas(canvas, gl, GRADIENT_SCALE)
  const resize = new ResizeObserver(() => {
    fitCanvas(canvas, gl, GRADIENT_SCALE)
    // resizing clears the canvas, and a still gradient has no next frame to repaint it
    if (isStill) draw(performance.now())
  })
  resize.observe(canvas)

  function draw(now: number) {
    gl.uniform2f(uRes, canvas.width, canvas.height)
    gl.uniform1f(uTime, isStill ? 8 : (now - startedAt) / 1000 + 8)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    if (!isStill && isVisible) frame = requestAnimationFrame(draw)
  }

  const observer = new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting
    cancelAnimationFrame(frame)
    if (isVisible) frame = requestAnimationFrame(draw)
  })
  observer.observe(canvas)
  frame = requestAnimationFrame(draw)

  return () => {
    fade?.kill()
    cancelAnimationFrame(frame)
    observer.disconnect()
    resize.disconnect()
    gl.getExtension("WEBGL_lose_context")?.loseContext()
  }
}

// lets the title intro drive the logo's ring wipe; keyed by the logo's host element
const logoReveals = new WeakMap<HTMLElement, (reveal: number) => void>()

function startLogo(canvas: HTMLCanvasElement): (() => void) | null {
  const program = createProgram(canvas, LOGO_FRAGMENT, {
    antialias: false,
    alpha: true,
    premultipliedAlpha: true,
  })
  if (!program) return null
  const { gl, uniform } = program
  const uRes = uniform("uRes")
  const uReveal = uniform("uReveal")
  const host = canvas.parentElement
  let reveal = Number(host?.dataset.reveal ?? 1)
  let frame = 0

  function draw() {
    fitCanvas(canvas, gl, window.devicePixelRatio || 1)
    gl.uniform2f(uRes, canvas.width, canvas.height)
    gl.uniform1f(uReveal, reveal)
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
  }

  const resize = new ResizeObserver(() => {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(draw)
  })
  resize.observe(canvas)
  draw()
  if (host)
    logoReveals.set(host, (value) => {
      reveal = value
      draw()
    })

  return () => {
    if (host) logoReveals.delete(host)
    cancelAnimationFrame(frame)
    resize.disconnect()
    gl.getExtension("WEBGL_lose_context")?.loseContext()
  }
}

// the live site's film grain: grey noise redrawn every couple of seconds over the whole hero
export function AbiGrain() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    let image: ImageData | null = null
    // a hero carried over is on screen already and can't wait a frame to be told so
    let isOnScreen = isHeroHandoff()
    let interval = 0

    function resize() {
      if (!canvas || !ctx || !isOnScreen) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.floor(canvas.clientWidth * dpr))
      canvas.height = Math.max(1, Math.floor(canvas.clientHeight * dpr))
      image = ctx.createImageData(canvas.width, canvas.height)
      draw()
    }

    function draw() {
      if (!ctx || !image) return
      const data = image.data
      for (let i = 0; i < data.length; i += 4) {
        const value = Math.random() * 255
        data[i] = value
        data[i + 1] = value
        data[i + 2] = value
        data[i + 3] = GRAIN_ALPHA
      }
      ctx.putImageData(image, 0, 0)
    }

    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    // a full screen of random pixels is costly, so a hero out of view draws none
    const visibility = new IntersectionObserver(([entry]) => {
      isOnScreen = entry.isIntersecting
      window.clearInterval(interval)
      if (!isOnScreen) return
      resize()
      if (!prefersReducedMotion())
        interval = window.setInterval(draw, GRAIN_REFRESH_MS)
    })
    visibility.observe(canvas)
    return () => {
      observer.disconnect()
      visibility.disconnect()
      window.clearInterval(interval)
    }
  }, [])
  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 size-full"
    />
  )
}

export function AbiGradient({ className }: { className?: string }) {
  const hostRef = useWebGL(startGradient)
  return (
    <div
      ref={hostRef}
      aria-hidden
      className={cn("size-full bg-[#f7f8fa]", className)}
    />
  )
}

// the initials gather as "ABI" in the middle, slide into the stacked title, then the words and the mark fill in
function playTitleIntro(
  stage: HTMLElement,
  title: HTMLElement,
  logo: HTMLElement
): gsap.core.Timeline {
  const initials = [...title.querySelectorAll<HTMLElement>("[data-initial]")]
  const rests = title.querySelectorAll<HTMLElement>("[data-rest]")
  // measure the settled layout even if an earlier run left the initials offset
  gsap.set(initials, { x: 0, y: 0, yPercent: 0 })
  const box = stage.getBoundingClientRect()
  const rects = initials.map((el) => el.getBoundingClientRect())
  // each initial carries the title's tracking after it; the last one's would push the row off centre
  const tracking = parseFloat(getComputedStyle(title).letterSpacing) || 0
  const rowWidth = rects.reduce((sum, rect) => sum + rect.width, 0) - tracking
  let left = box.left + (box.width - rowWidth) / 2
  const offsets = rects.map((rect) => {
    const offset = {
      x: left - rect.left,
      y: box.top + (box.height - rect.height) / 2 - rect.top,
    }
    left += rect.width
    return offset
  })

  gsap.set(rests, { autoAlpha: 0 })
  gsap.set(initials, {
    x: (i) => offsets[i].x,
    y: (i) => offsets[i].y,
    autoAlpha: 0,
  })
  gsap.set(title, { visibility: "visible" })
  const wipe = { reveal: 0 }

  return gsap
    .timeline({ delay: 0.2 })
    .fromTo(
      initials,
      { yPercent: 40 },
      { autoAlpha: 1, yPercent: 0, duration: 0.6, ease: "power3.out" }
    )
    .to(
      initials,
      { x: 0, y: 0, duration: 0.9, stagger: 0.06, ease: "power3.inOut" },
      "+=0.35"
    )
    .fromTo(
      rests,
      { x: -8 },
      { autoAlpha: 1, x: 0, duration: 0.6, stagger: 0.12, ease: "power2.out" },
      "-=0.15"
    )
    .to(
      wipe,
      {
        reveal: 1,
        duration: 1.2,
        ease: "power2.inOut",
        onUpdate: () => logoReveals.get(logo)?.(wipe.reveal),
      },
      "<"
    )
}

export function AbiHeroBody({
  title,
  as: Title,
}: {
  title: string
  as: "h1" | "h2"
}) {
  const logoRef = useWebGL(startLogo)
  const stageRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const { hasIntro, isEntering } = useHeroEnter(Title === "h1", stageRef)

  useLayoutEffect(() => {
    const stage = stageRef.current
    const heading = titleRef.current
    const logo = logoRef.current
    if (!hasIntro || !isEntering || !stage || !heading || !logo) return
    if (prefersReducedMotion()) {
      logo.dataset.reveal = "1"
      logoReveals.get(logo)?.(1)
      gsap.set(heading, { visibility: "visible" })
      return
    }
    // measured once Oswald is in, or the fallback font's widths set the starting row
    let tl: gsap.core.Timeline | null = null
    let isCancelled = false
    const start = () => {
      if (!isCancelled) tl = playTitleIntro(stage, heading, logo)
    }
    if (document.fonts.status === "loaded") start()
    else void document.fonts.ready.then(start)
    return () => {
      isCancelled = true
      tl?.kill()
    }
  }, [hasIntro, isEntering, logoRef])

  return (
    <div
      ref={stageRef}
      className="absolute inset-0 flex items-center justify-center px-6"
    >
      <div className="group flex items-center gap-4">
        <div
          ref={logoRef}
          aria-hidden
          data-reveal={hasIntro ? 0 : 1}
          className="w-[clamp(4rem,6vw,5.25rem)] shrink-0"
          style={{ aspectRatio: LOGO_ASPECT }}
        />
        <Title
          ref={titleRef}
          // hidden until the intro has placed the initials, so a server render never flashes the settled title
          style={hasIntro ? { visibility: "hidden" } : undefined}
          className={cn(
            oswald.className,
            "text-left text-base leading-tight font-medium tracking-[0.14em] text-[var(--hero-fg)] uppercase md:text-lg"
          )}
        >
          <BrandedTitle title={title} />
        </Title>
      </div>
    </div>
  )
}

export function AbiHeroLine({ contribution }: { contribution: string }) {
  return (
    <p
      className={cn(
        CONTENT_COLUMN,
        oswald.className,
        "absolute inset-x-0 bottom-6 text-2xl leading-[1.1] font-bold text-balance text-[var(--hero-fg)] uppercase md:bottom-8 md:text-4xl"
      )}
    >
      <span className="block max-w-[40ch]">{contribution}</span>
    </p>
  )
}

function BrandedTitle({ title }: { title: string }) {
  return title.split(" ").map((word) => (
    <span
      key={word}
      className={cn("block", word === BRAND_WORD && "text-[#0045ff]")}
    >
      <span data-initial className="inline-block">
        {word.charAt(0)}
      </span>
      <span data-rest className="inline-block">
        {/* the intro owns data-rest's opacity, so the hover dim sits on an inner span */}
        <span className="transition-opacity duration-normal ease-out-expo group-hover:opacity-25">
          {word.slice(1)}
        </span>
      </span>
    </span>
  ))
}
