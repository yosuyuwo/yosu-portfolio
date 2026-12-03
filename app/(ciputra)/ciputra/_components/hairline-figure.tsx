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

const FIGURE_MODULES: Readonly<Record<string, () => Promise<unknown>>> = {
  cip: () => import("./hairline/cip.js"),
  formulir: () => import("./hairline/formulir.js"),
  jendela: () => import("./hairline/jendela.js"),
  mixer: () => import("./hairline/mixer.js"),
  rak: () => import("./hairline/rak.js"),
  syuting: () => import("./hairline/syuting.js"),
  tangga: () => import("./hairline/tangga.js"),
  toko: () => import("./hairline/toko.js"),
}

const figures = new Map<string, Promise<Figure>>()
const waiting = new Map<string, (figure: Figure) => void>()
let kernel: Promise<Kernel> | null = null

function loadKernel(): Promise<Kernel> {
  kernel ??= import("./hairline/kernel.js").then(({ default: hl }) => {
    // figures read the kernel as the global HL
    window.HL = hl
    hl.inject(document)
    window.hairline = (figure) => waiting.get(figure.name)?.(figure)
    return hl
  })
  return kernel
}

function loadFigure(name: string): Promise<Figure> {
  const cached = figures.get(name)
  if (cached) return cached
  const load = FIGURE_MODULES[name]
  if (!load) return Promise.reject(new Error(`No hairline figure "${name}"`))
  const promise = loadKernel().then(
    () =>
      new Promise<Figure>((resolve, reject) => {
        waiting.set(name, resolve)
        load().catch(reject)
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
