"use client"

import { useEffect, useRef } from "react"

import { cn } from "@/lib/utils"

type Handle = { set: (value: number) => void; destroy: () => void }

type Figure = {
  name: string
  means: string
  range: readonly [number, number, number]
  tour: readonly ([number, number] | null)[] | null
  mount: (
    host: {
      stage: HTMLElement
      svg: SVGSVGElement
      read: { textContent: string }
    },
    value: number
  ) => Handle
}

type Kernel = {
  inject: (root: Document) => void
  mk: (
    tag: string,
    attrs: Record<string, string>,
    parent: Element
  ) => SVGSVGElement
  tour: (
    stage: HTMLElement,
    stops: readonly ([number, number] | null)[]
  ) => { stop: () => void }
  LAP: readonly ([number, number] | null)[]
}

declare global {
  interface Window {
    HL?: Kernel
    hairline?: (figure: Figure) => void
  }
}

const BASE = "/ciputra/hairline"
const figures = new Map<string, Promise<Figure>>()
const waiting = new Map<string, (figure: Figure) => void>()
let kernel: Promise<Kernel> | null = null

function loadScript(src: string, isModule: boolean): Promise<void> {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script")
    script.src = src
    if (isModule) script.type = "module"
    script.onload = () => resolve()
    script.onerror = () => reject(new Error(`Could not load ${src}`))
    document.head.appendChild(script)
  })
}

function loadKernel(): Promise<Kernel> {
  kernel ??= loadScript(`${BASE}/kernel.js`, false).then(() => {
    const hl = window.HL
    if (!hl) throw new Error("Hairline kernel did not load")
    hl.inject(document)
    window.hairline = (figure) => waiting.get(figure.name)?.(figure)
    return hl
  })
  return kernel
}

function loadFigure(name: string): Promise<Figure> {
  const cached = figures.get(name)
  if (cached) return cached
  const promise = loadKernel().then(
    () =>
      new Promise<Figure>((resolve, reject) => {
        waiting.set(name, resolve)
        loadScript(`${BASE}/${name}.js`, true).catch(reject)
      })
  )
  figures.set(name, promise)
  return promise
}

type Props = {
  name: string
  label: string
  className?: string
}

export function HairlineFigure({ name, label, className }: Props) {
  const stageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    let isCancelled = false
    let teardown = () => {}

    Promise.all([loadKernel(), loadFigure(name)])
      .then(([hl, figure]) => {
        if (isCancelled) return
        const svg = hl.mk(
          "svg",
          { viewBox: "0 0 400 320", "aria-hidden": "true" },
          stage
        )
        const read = { textContent: "rest" }
        const handle = figure.mount({ stage, svg, read }, figure.range[1])
        const stops = figure.tour ?? hl.LAP
        const tour = stops.length > 0 ? hl.tour(stage, stops) : null
        teardown = () => {
          tour?.stop()
          handle.destroy()
          svg.remove()
        }
      })
      .catch(() => stage.setAttribute("data-hairline-failed", ""))

    return () => {
      isCancelled = true
      teardown()
    }
  }, [name])

  return (
    <div
      ref={stageRef}
      data-hairline={name}
      role="img"
      aria-label={label}
      className={cn(
        "relative size-full [--hairline-hi:var(--brand)] [--hairline-plate:var(--background)] [--hairline-stroke:1.3]",
        className
      )}
    />
  )
}
