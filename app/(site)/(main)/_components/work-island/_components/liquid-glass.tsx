"use client"

// the island's surface: an SVG filter bends the page behind the bar and flips it under the current work's marker; Safari and Firefox get a look-alike.

import { useEffect, useId, useRef, type RefObject } from "react"

import { cn } from "@/lib/utils"

import { barMap, LENS_RADIUS_PX, lensBend, lensMap } from "../_lib/glass-maps"

const BAR_BEND_PX = 56
const BAR_BLUR_PX = 3
const LENS_BLUR_PX = 2.5
// the flip leaves jagged pixels at the rounded corners
const LENS_SMOOTH_PX = 0.7

const FAKE_LAYER =
  "absolute group-data-bends/glass:hidden [@media(prefers-reduced-transparency:reduce)]:hidden"

export type Lens = {
  left: number
  top: number
  width: number
  height: number
  opacity: number
  // changes whenever the positions were measured again, rather than carried on from the last reading
  measured: number
}
// positions are in viewport pixels
export type MoveLens = (lens: Lens) => void

// the bend re-filters the backdrop on every scrolled frame, more than phones keep up with
const BEND_MEDIA = "(hover: hover) and (pointer: fine)"
// a growing bar is drawn with the old map stretched, and gets its own once it settles
const REFIT_DELAY_MS = 120

// Safari and Firefox accept the CSS but don't draw it, so @supports can't answer this
function canBendBackdrop(): boolean {
  const { userAgentData } = navigator as Navigator & {
    userAgentData?: { brands: readonly { brand: string }[] }
  }
  const isChromium =
    userAgentData?.brands.some(({ brand }) => brand === "Chromium") ?? false
  return isChromium && window.matchMedia(BEND_MEDIA).matches
}

function setAttributes(
  element: Element,
  attributes: Record<string, string | number>
) {
  for (const [name, value] of Object.entries(attributes))
    element.setAttribute(name, String(value))
}

export function LiquidGlass({
  moveLensRef,
  className,
}: {
  moveLensRef: RefObject<MoveLens | null>
  className?: string
}) {
  const filterId = `glass-${useId().replace(/[^\w-]/g, "")}`
  const rootRef = useRef<HTMLDivElement>(null)
  const surfaceRef = useRef<HTMLDivElement>(null)
  const fakeLensRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<SVGFEImageElement>(null)
  const lensRef = useRef<SVGFEImageElement>(null)
  const lensBendRef = useRef<SVGFEDisplacementMapElement>(null)
  const lensAlphaRef = useRef<SVGFEFuncAElement>(null)

  useEffect(() => {
    const fakeLens = fakeLensRef.current
    if (!fakeLens || canBendBackdrop()) return
    let origin: DOMRect | undefined
    let originMeasured = -1
    moveLensRef.current = ({ left, top, width, height, opacity, measured }) => {
      if (measured !== originMeasured || !origin) {
        origin = fakeLens.parentElement?.getBoundingClientRect()
        originMeasured = measured
      }
      if (!origin) return
      Object.assign(fakeLens.style, {
        width: `${width}px`,
        height: `${height}px`,
        opacity: String(opacity),
        transform: `translate(${left - origin.left}px, ${top - origin.top}px)`,
      })
    }
    return () => {
      moveLensRef.current = null
    }
  }, [moveLensRef])

  useEffect(() => {
    const root = rootRef.current
    const surface = surfaceRef.current
    const bar = barRef.current
    const lens = lensRef.current
    const bend = lensBendRef.current
    const lensAlpha = lensAlphaRef.current
    if (!root || !surface || !bar || !lens || !bend || !lensAlpha) return
    if (!canBendBackdrop()) return
    if (window.matchMedia("(prefers-reduced-transparency: reduce)").matches)
      return

    let refitTimer = 0
    const fitMap = () => {
      const width = surface.offsetWidth
      const height = surface.offsetHeight
      if (width && height) bar.setAttribute("href", barMap(width, height))
    }
    const fit = () => {
      const width = surface.offsetWidth
      const height = surface.offsetHeight
      if (!width || !height) return
      setAttributes(bar, { width, height })
      window.clearTimeout(refitTimer)
      refitTimer = window.setTimeout(fitMap, REFIT_DELAY_MS)
    }
    fit()
    fitMap()
    let origin = surface.getBoundingClientRect()
    let originMeasured = -1
    moveLensRef.current = ({ left, top, width, height, opacity, measured }) => {
      lensAlpha.setAttribute("slope", String(opacity))
      if (!width || !height) return
      if (measured !== originMeasured) {
        origin = surface.getBoundingClientRect()
        originMeasured = measured
      }
      setAttributes(lens, {
        x: left - origin.left,
        y: top - origin.top,
        width,
        height,
      })
      const href = lensMap(width, height)
      if (lens.getAttribute("href") !== href) lens.setAttribute("href", href)
      bend.setAttribute("scale", String(lensBend(width)))
    }
    root.dataset.bends = ""
    surface.style.backdropFilter = `saturate(1.6) url(#${filterId})`
    // the filter lays the tint itself, thinner under the lens
    surface.style.backgroundColor = "transparent"
    const observer = new ResizeObserver(fit)
    observer.observe(surface)
    return () => {
      observer.disconnect()
      window.clearTimeout(refitTimer)
      moveLensRef.current = null
      delete root.dataset.bends
      surface.style.backdropFilter = ""
      surface.style.backgroundColor = ""
    }
  }, [filterId, moveLensRef])

  return (
    <div
      ref={rootRef}
      aria-hidden
      className="group/glass pointer-events-none absolute inset-0"
    >
      <svg className="absolute size-0">
        <filter
          id={filterId}
          x="0"
          y="0"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feImage
            ref={barRef}
            x="0"
            y="0"
            preserveAspectRatio="none"
            result="bar-map"
          />
          <feGaussianBlur in="SourceGraphic" stdDeviation={BAR_BLUR_PX} />
          <feDisplacementMap
            in2="bar-map"
            scale={BAR_BEND_PX}
            xChannelSelector="R"
            yChannelSelector="B"
            result="bar"
          />
          <feFlood className="transition-[flood-color] duration-slow [flood-color:var(--background)] [flood-opacity:var(--glass-tint)]" />
          <feComposite in2="bar" operator="over" result="tinted-bar" />

          <feImage
            ref={lensRef}
            width="1"
            height="1"
            preserveAspectRatio="none"
            result="lens-map"
          />
          <feGaussianBlur in="SourceGraphic" stdDeviation={LENS_BLUR_PX} />
          <feDisplacementMap
            ref={lensBendRef}
            in2="lens-map"
            scale="0"
            xChannelSelector="R"
            yChannelSelector="B"
          />
          <feGaussianBlur stdDeviation={LENS_SMOOTH_PX} result="lens" />
          <feFlood className="transition-[flood-color] duration-slow [flood-color:var(--background)] [flood-opacity:var(--glass-lens-tint)]" />
          <feComposite in2="lens" operator="over" />
          <feComposite in2="lens-map" operator="in" />
          <feComponentTransfer result="lens-cut">
            <feFuncA ref={lensAlphaRef} type="linear" slope="0" />
          </feComponentTransfer>
          <feComposite in="lens-cut" in2="tinted-bar" operator="over" />
        </filter>
      </svg>
      {/* the look-alike rim: a heavier, brighter blur that shows through the surface's edge */}
      <div
        className={cn(
          FAKE_LAYER,
          "inset-0 p-2 backdrop-blur-xl backdrop-brightness-125 backdrop-saturate-200 [mask:linear-gradient(#000_0_0)_content-box_exclude,linear-gradient(#000_0_0)] pointer-coarse:hidden",
          className
        )}
      />
      <div
        ref={surfaceRef}
        className={cn(
          "absolute inset-0 bg-[color-mix(in_oklch,var(--background)_var(--glass-tint),transparent)] shadow-[inset_0_1px_0_var(--glass-rim),inset_0_0_10px_var(--glass-glow),0_10px_30px_-8px_rgb(0_0_0/0.3)] ring-1 ring-foreground/10 backdrop-blur-md backdrop-saturate-150 transition-[background-color,box-shadow] duration-slow ring-inset [@media(prefers-reduced-transparency:reduce)]:bg-background",
          className
        )}
      />
      <div
        ref={fakeLensRef}
        style={{ borderRadius: LENS_RADIUS_PX }}
        className={cn(
          FAKE_LAYER,
          "top-0 left-0 bg-linear-to-br from-(--glass-rim) via-transparent via-45% to-(--glass-glow) opacity-0 backdrop-brightness-105"
        )}
      />
    </div>
  )
}
