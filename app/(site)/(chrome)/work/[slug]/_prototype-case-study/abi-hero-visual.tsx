"use client"

// PROTOTYPE: ABI's hero: a soft blue WebGL gradient after the live site's, with the association's mark drawn in WebGL at the centre.

import { useEffect, useRef } from "react"
import { Oswald } from "next/font/google"

import { cn } from "@/lib/utils"

const oswald = Oswald({ subsets: ["latin"], weight: ["400", "500"] })

const GRADIENT_SCALE = 0.5
const LOGO_ASPECT = 823 / 588
const LOGO_DRAW_S = 1.6
const LOGO_DELAY_S = 0.25

const VERTEX = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`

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

const float PI = 3.14159265;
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
float sweep(vec2 p, vec2 c, float start, float reveal) {
  float a = atan(p.y - c.y, p.x - c.x);
  float u = fract((a - start) / (2.0 * PI) + 1.0);
  return smoothstep(reveal, reveal - 0.02, u);
}
float depth(vec2 p, vec2 c) {
  return clamp((length(p - c) - INNER) / (OUTER - INNER), 0.0, 1.0);
}

void main() {
  vec2 p = gl_FragCoord.xy / uRes.y;
  float aa = 1.2 / uRes.y;
  float blueRing = band(p, BLUE_C, aa) * sweep(p, BLUE_C, -1.9, uReveal * 1.02);
  float greyRing = band(p, GREY_C, aa) * sweep(p, GREY_C, 1.2, uReveal * 1.1 - 0.08);

  vec3 blue = mix(vec3(0.0, 0.27, 1.0), vec3(0.23, 0.49, 0.88), smoothstep(0.35, 0.75, depth(p, BLUE_C)));
  blue = mix(blue, vec3(0.08, 0.36, 0.62), smoothstep(0.1, -0.5, p.x - BLUE_C.x + p.y - BLUE_C.y) * 0.55);
  vec3 grey = mix(vec3(0.71, 0.75, 0.8), vec3(0.47, 0.55, 0.6), smoothstep(0.35, 0.8, depth(p, GREY_C)));
  grey = mix(grey, vec3(0.62, 0.67, 0.68), smoothstep(0.0, -0.4, p.x - GREY_C.x) * 0.5);

  bool isBlueOnTop = p.y > 0.5;
  float gapWidth = 0.035;
  if (isBlueOnTop) greyRing *= 1.0 - edgeGap(p, BLUE_C, gapWidth);
  else blueRing *= 1.0 - edgeGap(p, GREY_C, gapWidth);

  vec3 col = isBlueOnTop ? mix(grey, blue, blueRing) : mix(blue, grey, greyRing);
  float alpha = max(blueRing, greyRing);
  gl_FragColor = vec4(col * alpha, alpha);
}
`

type Program = {
  gl: WebGLRenderingContext
  uniform: (name: string) => WebGLUniformLocation | null
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null
}

function createProgram(
  canvas: HTMLCanvasElement,
  fragment: string,
  attributes: WebGLContextAttributes
): Program | null {
  const gl = canvas.getContext("webgl", attributes)
  if (!gl) return null
  const vs = compile(gl, gl.VERTEX_SHADER, VERTEX)
  const fs = compile(gl, gl.FRAGMENT_SHADER, fragment)
  const program = gl.createProgram()
  if (!vs || !fs || !program) return null
  gl.attachShader(program, vs)
  gl.attachShader(program, fs)
  gl.linkProgram(program)
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW
  )
  const pos = gl.getAttribLocation(program, "aPos")
  gl.enableVertexAttribArray(pos)
  gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0)
  return { gl, uniform: (name) => gl.getUniformLocation(program, name) }
}

function fitCanvas(
  canvas: HTMLCanvasElement,
  gl: WebGLRenderingContext,
  scale: number
) {
  const w = Math.max(1, Math.round(canvas.clientWidth * scale))
  const h = Math.max(1, Math.round(canvas.clientHeight * scale))
  if (canvas.width === w && canvas.height === h) return
  canvas.width = w
  canvas.height = h
  gl.viewport(0, 0, w, h)
}

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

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
  const startedAt = performance.now()
  let frame = 0
  let isVisible = true

  function draw(now: number) {
    fitCanvas(canvas, gl, GRADIENT_SCALE)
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
    cancelAnimationFrame(frame)
    observer.disconnect()
    gl.getExtension("WEBGL_lose_context")?.loseContext()
  }
}

function easeOutExpo(t: number): number {
  return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t)
}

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
  const isStill = prefersReducedMotion()
  const startedAt = performance.now()
  let reveal = isStill ? 1 : 0
  let frame = 0

  function draw(now: number) {
    if (!isStill) {
      const t = ((now - startedAt) / 1000 - LOGO_DELAY_S) / LOGO_DRAW_S
      reveal = easeOutExpo(Math.min(1, Math.max(0, t)))
    }
    fitCanvas(canvas, gl, window.devicePixelRatio || 1)
    gl.uniform2f(uRes, canvas.width, canvas.height)
    gl.uniform1f(uReveal, reveal)
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    if (reveal < 1) frame = requestAnimationFrame(draw)
  }

  const resize = new ResizeObserver(() => {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(draw)
  })
  resize.observe(canvas)

  return () => {
    cancelAnimationFrame(frame)
    resize.disconnect()
    gl.getExtension("WEBGL_lose_context")?.loseContext()
  }
}

function useWebGL(start: (canvas: HTMLCanvasElement) => (() => void) | null) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    return start(canvas) ?? undefined
  }, [start])
  return canvasRef
}

export function AbiGradient({ className }: { className?: string }) {
  const canvasRef = useWebGL(startGradient)
  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={cn("size-full bg-[#f7f8fa]", className)}
    />
  )
}

export function AbiHeroBody({
  title,
  subtitle,
  as: Title,
}: {
  title: string
  subtitle: string
  as: "h1" | "h2"
}) {
  const logoRef = useWebGL(startLogo)
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-6 text-center">
      <canvas
        ref={logoRef}
        aria-hidden
        className="w-[clamp(4.5rem,7vw,6rem)]"
        style={{ aspectRatio: LOGO_ASPECT }}
      />
      <Title
        className={cn(
          oswald.className,
          "text-base font-medium tracking-[0.14em] text-[var(--hero-fg)] uppercase md:text-lg"
        )}
      >
        {title}
      </Title>
      <p className="max-w-[38ch] text-sm leading-relaxed text-pretty text-[var(--hero-muted)]">
        {subtitle}
      </p>
    </div>
  )
}
