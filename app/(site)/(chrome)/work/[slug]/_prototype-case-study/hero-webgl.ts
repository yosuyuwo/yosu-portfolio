"use client"

// PROTOTYPE: shared WebGL plumbing for the case-study heroes: one full-canvas quad per fragment shader.

import { useEffect, useRef } from "react"

export const VERTEX = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`

export type Program = {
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

export function createProgram(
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

export function fitCanvas(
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

export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

// a fresh canvas per effect run: a canvas whose context was lost hands back that same dead context forever
export function useWebGL(
  start: (canvas: HTMLCanvasElement) => (() => void) | null
) {
  const hostRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    const canvas = document.createElement("canvas")
    canvas.className = "block size-full"
    host.appendChild(canvas)
    const stop = start(canvas)
    return () => {
      stop?.()
      canvas.remove()
    }
  }, [start])
  return hostRef
}

// a "next project" click stamps this so the arriving hero skips its intro; it expires so a later visit still plays it
const HANDOFF_WINDOW_MS = 3000
let handoffAt = -Infinity

export function beginHeroHandoff(): void {
  handoffAt = performance.now()
}

export function isHeroHandoff(): boolean {
  return performance.now() - handoffAt < HANDOFF_WINDOW_MS
}
