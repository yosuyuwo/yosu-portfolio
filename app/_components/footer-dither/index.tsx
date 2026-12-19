"use client"

import Image from "next/image"

import { useWebGL } from "@/app/_lib/webgl"
import { HERO_PORTRAIT } from "@/lib/site-content"
import { cn } from "@/lib/utils"

import portrait from "./_assets/portrait.webp"
import { Wordmark } from "./_components/wordmark"
import { startDither } from "./_lib/start-dither"

// on phones the shoulders run off the edges, which leaves the face enough dots to read
const PORTRAIT_PLACE =
  "mb-[4vw] -ml-[6%] w-[132%] sm:mx-auto sm:mb-[2vw] sm:w-[72%] lg:mb-[3vw] lg:w-[56%]"
const STATE_ATTR = "data-dither"

function start(canvas: HTMLCanvasElement): (() => void) | null {
  const stage = canvas.closest("[data-dither-stage]")
  return startDither(canvas, {
    onReady: () => stage?.setAttribute(STATE_ATTR, "on"),
    onFail: () => stage?.setAttribute(STATE_ATTR, "off"),
  })
}

export function FooterDither({
  className = "relative mt-10 lg:col-span-2 lg:mt-4",
  portraitClassName = PORTRAIT_PLACE,
}: {
  className?: string
  portraitClassName?: string
}) {
  const hostRef = useWebGL(start)

  return (
    <div
      data-dither-stage
      className={cn("group/dither overflow-hidden select-none", className)}
    >
      <div
        data-portrait
        role="img"
        aria-label={HERO_PORTRAIT.alt}
        className={cn("aspect-[1100/839]", portraitClassName)}
      >
        <Image
          src={portrait}
          alt=""
          sizes="(min-width: 1024px) 56vw, 132vw"
          className="hidden size-full [mask-image:linear-gradient(to_bottom,black_45%,transparent_96%)] opacity-35 grayscale group-data-[dither=off]/dither:block"
        />
      </div>
      {/* the shape the dots copy, and the plain text whenever WebGL is missing */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 group-data-[dither=on]/dither:opacity-0"
      >
        <Wordmark />
      </div>
      <div
        ref={hostRef}
        aria-hidden
        className="absolute inset-0 group-data-[dither=off]/dither:hidden"
      />
    </div>
  )
}
