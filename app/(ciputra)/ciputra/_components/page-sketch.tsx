import { Fragment } from "react"

import type { PageBand, PageRegion } from "@/lib/ciputra/deck"
import { cn } from "@/lib/utils"

import { ACCENT_COLOR } from "../_lib/accent"

const REGION_WEIGHT: Record<PageRegion, number> = {
  navbar: 1,
  main: 2,
  footer: 1.4,
}

type Props = {
  bands: readonly PageBand[]
  isStage?: boolean
  isFeatured?: boolean
  className?: string
}

export function PageSketch({
  bands,
  isStage = false,
  isFeatured = false,
  className,
}: Props) {
  return (
    <ol
      aria-label="Susunan halaman"
      className={cn(
        "flex h-full flex-col border border-foreground/25",
        isStage
          ? "gap-[0.5cqw] squircle-lg p-[0.7cqw]"
          : "gap-1.5 squircle p-2",
        className
      )}
    >
      {bands.map((band) => (
        <Fragment key={band.label}>
          <SketchBand band={band} isStage={isStage} isFeatured={isFeatured} />
          {band.isFoldEnd && <FoldLine isStage={isStage} />}
        </Fragment>
      ))}
    </ol>
  )
}

function FoldLine({ isStage }: { isStage: boolean }) {
  return (
    <li
      aria-label="Batas layar pertama"
      className={cn(
        "flex shrink-0 items-center border-t-2 border-dashed border-foreground/70 font-semibold",
        isStage ? "gap-[0.6cqw] text-[1cqw]" : "gap-2 text-xs"
      )}
    >
      <span className="ml-auto pt-[0.2em]">fold</span>
    </li>
  )
}

type BandProps = { band: PageBand; isStage: boolean; isFeatured: boolean }

function SketchBand({ band, isStage, isFeatured }: BandProps) {
  const { fill } = band
  const isInk = fill === "ink"
  const accent = fill && fill !== "ink" ? ACCENT_COLOR[fill] : undefined
  return (
    <li
      className={cn(
        "flex min-h-0 basis-0 flex-col justify-center overflow-hidden",
        isFeatured && (isStage ? "gap-[0.3cqw] px-[1.4cqw]" : "py-2"),
        isStage ? "squircle px-[1cqw]" : "squircle px-3 py-1",
        isInk && "bg-foreground text-background",
        accent && "text-white",
        !band.fill && "bg-foreground/[0.06] text-muted-foreground"
      )}
      style={{
        flexGrow: band.weight ?? REGION_WEIGHT[band.region],
        backgroundColor: accent,
      }}
    >
      <span
        className={cn(
          "leading-tight font-semibold tracking-[-0.02em]",
          isStage ? "text-[1.3cqw]" : "text-sm",
          isFeatured &&
            (isStage
              ? "w-[20cqw] shrink-0 text-[1.8cqw]"
              : "sm:w-32 sm:shrink-0")
        )}
      >
        {band.label}
      </span>
      {band.detail && (
        <span
          className={cn(
            "leading-snug opacity-80",
            isStage ? "text-[1cqw]" : "text-xs",
            isFeatured && (isStage ? "text-[1.2cqw]" : "text-sm")
          )}
        >
          {band.detail}
        </span>
      )}
    </li>
  )
}
