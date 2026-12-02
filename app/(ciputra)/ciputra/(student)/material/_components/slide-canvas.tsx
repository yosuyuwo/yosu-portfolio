import type { ReactNode } from "react"

import {
  isSteppedBlock,
  slideLayout,
  type SlideBlock,
  type StudentSlide,
} from "@/lib/ciputra/deck"
import { cn } from "@/lib/utils"

import { AccentMark } from "../../../_components/accent-mark"
import { HairlineFigure } from "../../../_components/hairline-figure"
import { SlideBlockView } from "../../../_components/slide-view"
import { StagePortrait } from "../../../_components/stage-portrait"
import { SteppedNote, SteppedVisual } from "../../../_components/stepped-visual"
import { toneAccent } from "../../../_lib/accent"
import { hasSolidTone, SLIDE_TONE_CLASS } from "../../../_lib/slide-tone"
import { DISPLAY } from "../../../_lib/swiss"
import { PollPanel } from "./poll-panel"
import { QuizPanel } from "./quiz-panel"

type OpenSlide = Extract<StudentSlide, { status: "open" }>
type BlockKind = SlideBlock["kind"]

const TITLE = cn(DISPLAY, "leading-[0.95]")

function pick(blocks: readonly SlideBlock[], kinds: readonly BlockKind[]) {
  return blocks.filter((block) => kinds.includes(block.kind))
}

function omit(blocks: readonly SlideBlock[], kinds: readonly BlockKind[]) {
  return blocks.filter((block) => !kinds.includes(block.kind))
}

function Blocks({ blocks }: { blocks: readonly SlideBlock[] }) {
  return blocks.map((block, position) => (
    <SlideBlockView key={`${block.kind}-${position}`} block={block} />
  ))
}

function Figure({
  blocks,
  className,
}: {
  blocks: readonly SlideBlock[]
  className?: string
}) {
  const figure = blocks.find((block) => block.kind === "figure")
  if (!figure) return null
  return (
    <div className={cn("hidden md:block", className)}>
      <HairlineFigure name={figure.name} label={figure.label} />
    </div>
  )
}

function Title({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return <h2 className={cn(TITLE, className)}>{children}</h2>
}

export function SlideCanvas({ slide }: { slide: OpenSlide }) {
  if (!hasSolidTone(slide.tone)) return <SlideLayout slide={slide} />
  return (
    <div
      className={cn(
        "-mx-2 squircle-xl bg-background px-6 py-10 text-foreground md:mx-0 md:px-12 md:py-14",
        SLIDE_TONE_CLASS[slide.tone]
      )}
    >
      <SlideLayout slide={slide} />
    </div>
  )
}

function SlideLayout({ slide }: { slide: OpenSlide }) {
  const layout = slideLayout(slide)
  const { blocks } = slide
  const title = (
    <>
      {slide.accent && slide.tone !== slide.accent && (
        <AccentMark accent={slide.accent} className="mr-[0.25em]" />
      )}
      {slide.title}
    </>
  )

  if (layout === "poll" && slide.poll?.kind === "quiz") {
    return (
      <div className="flex flex-col gap-8">
        <Title className="max-w-4xl text-3xl md:text-5xl">{title}</Title>
        <Blocks blocks={omit(blocks, ["page"])} />
        {blocks.some((block) => block.kind === "page") && (
          <div className="h-96 max-w-sm">
            <Blocks blocks={pick(blocks, ["page"])} />
          </div>
        )}
        {slide.poll.question !== slide.title && (
          <p className="text-lg leading-snug font-semibold">
            {slide.poll.question}
          </p>
        )}
        <QuizPanel
          key={slide.id}
          slideId={slide.id}
          poll={slide.poll}
          slideAccent={toneAccent(slide.tone)}
        />
      </div>
    )
  }

  if (layout === "poll" && slide.poll) {
    return (
      <div className="flex flex-col gap-8">
        <Title
          className={cn(
            "max-w-4xl text-4xl md:text-6xl",
            slide.isTitleHidden && "sr-only"
          )}
        >
          {title}
        </Title>
        <Blocks blocks={blocks} />
        <PollPanel
          key={slide.id}
          slideId={slide.id}
          poll={slide.poll}
          hiddenCount={slide.steps - slide.revealed}
        />
      </div>
    )
  }

  if (layout === "chat") {
    const stepped = blocks.find(isSteppedBlock)
    return (
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <Title className="text-4xl md:text-5xl">{title}</Title>
          {stepped && (
            <SteppedNote
              block={stepped}
              revealed={slide.revealed}
              className="text-lg leading-snug font-medium text-pretty"
            />
          )}
          <Blocks blocks={blocks.filter((block) => !isSteppedBlock(block))} />
        </div>
        <div className="lg:col-span-7">
          {stepped && (
            <SteppedVisual block={stepped} revealed={slide.revealed} />
          )}
        </div>
      </div>
    )
  }

  if (layout === "cover") {
    return (
      <div className="grid gap-8 md:grid-cols-12 md:items-center">
        <div className="flex flex-col gap-8 md:col-span-7">
          <Title className="text-5xl md:text-7xl">{title}</Title>
          <Blocks blocks={omit(blocks, ["figure"])} />
        </div>
        <Figure blocks={blocks} className="h-72 md:col-span-5" />
      </div>
    )
  }

  if (layout === "agenda") {
    const parts = blocks.flatMap((block) =>
      block.kind === "map" ? block.items : []
    )
    return (
      <div className="grid gap-6 md:grid-cols-3">
        <Title className="sr-only">{title}</Title>
        {parts.map((part) => (
          <p
            key={part.label}
            className={cn(
              TITLE,
              "border-t border-foreground/20 pt-4 text-4xl md:text-5xl"
            )}
          >
            {part.label}
          </p>
        ))}
      </div>
    )
  }

  if (layout === "contrast") {
    return (
      <div className="flex flex-col gap-8">
        <Title className="max-w-3xl text-4xl md:text-5xl">{title}</Title>
        <div className="grid gap-8 md:grid-cols-2">
          <Blocks blocks={pick(blocks, ["example"])} />
        </div>
      </div>
    )
  }

  if (layout === "showcase") {
    return (
      <div className="grid gap-8 md:grid-cols-12 md:items-center">
        <div className="flex flex-col gap-6 md:col-span-7">
          <Title className="text-5xl md:text-7xl">{title}</Title>
          <Blocks blocks={omit(blocks, ["figure"])} />
        </div>
        <Figure blocks={blocks} className="h-72 md:col-span-5 md:h-96" />
      </div>
    )
  }

  if (layout === "section") {
    const isPartCover = blocks.some((block) => block.kind === "figure")
    return (
      <div className="flex flex-col gap-10">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="flex flex-col gap-6 md:col-span-7">
            <Title
              className={
                isPartCover ? "text-6xl md:text-8xl" : "text-4xl md:text-6xl"
              }
            >
              {title}
            </Title>
            <Blocks blocks={omit(blocks, ["map", "figure"])} />
          </div>
          <Figure
            blocks={blocks}
            className="block h-72 md:col-span-5 md:h-[28rem]"
          />
        </div>
        <Blocks blocks={pick(blocks, ["map"])} />
      </div>
    )
  }

  if (layout === "profile") {
    const portrait = blocks.find((block) => block.kind === "portrait")
    return (
      <div className="grid gap-8 md:grid-cols-12 md:items-end">
        {portrait && (
          <StagePortrait
            block={portrait}
            className="aspect-[4/3] w-full sm:max-w-sm md:col-span-4 md:aspect-[4/5] md:max-w-none"
          />
        )}
        <div className="flex flex-col gap-8 md:col-span-8">
          <Title className="text-5xl md:text-7xl">{title}</Title>
          <Blocks blocks={omit(blocks, ["portrait"])} />
        </div>
      </div>
    )
  }

  if (layout === "weights") {
    return (
      <div className="flex flex-col gap-10">
        <div className="grid gap-8 md:grid-cols-12">
          <Title className="text-4xl md:col-span-7 md:text-6xl">{title}</Title>
          <div className="flex flex-col gap-6 md:col-span-4 md:col-start-9">
            <Blocks blocks={omit(blocks, ["weights", "figure"])} />
          </div>
        </div>
        <Blocks blocks={pick(blocks, ["weights"])} />
      </div>
    )
  }

  if (layout === "page") {
    return (
      <div className="grid gap-8 md:grid-cols-12">
        <div className="flex flex-col gap-8 md:col-span-8 md:col-start-5 md:row-start-1">
          <Title className="text-4xl md:text-6xl">{title}</Title>
          <Blocks blocks={omit(blocks, ["page", "figure"])} />
        </div>
        <div className="h-80 md:col-span-4 md:col-start-1 md:row-start-1 md:h-auto md:min-h-[28rem]">
          <Blocks blocks={pick(blocks, ["page"])} />
        </div>
      </div>
    )
  }

  if (layout === "anatomy") {
    return (
      <div className="flex flex-col gap-8">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <Title className="text-4xl md:col-span-7 md:text-6xl">{title}</Title>
          <div className="flex flex-col gap-4 md:col-span-5">
            <Blocks blocks={omit(blocks, ["page", "figure"])} />
          </div>
        </div>
        <div className="h-[34rem] w-full max-w-xs self-center">
          <Blocks blocks={pick(blocks, ["page"])} />
        </div>
      </div>
    )
  }

  if (layout === "regions") {
    return (
      <div className="flex flex-col gap-8">
        <Title
          className={cn(
            "max-w-4xl text-4xl md:text-6xl",
            slide.isTitleHidden && "sr-only"
          )}
        >
          {title}
        </Title>
        <Blocks blocks={blocks} />
      </div>
    )
  }

  if (layout === "stat") {
    return (
      <div className="grid gap-8 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <Blocks blocks={pick(blocks, ["stat"])} />
        </div>
        <div className="flex flex-col gap-6 md:col-span-5">
          <Title className="text-2xl leading-[1.1] md:text-3xl">{title}</Title>
          <Blocks blocks={omit(blocks, ["stat"])} />
        </div>
      </div>
    )
  }

  if (layout === "split") {
    return (
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <Title className="text-4xl md:text-6xl">{title}</Title>
          <Blocks blocks={pick(blocks, ["lead"])} />
          <Figure blocks={blocks} className="mt-auto h-56 lg:-ml-6" />
        </div>
        <div className="flex flex-col justify-end gap-6 lg:col-span-6 lg:col-start-7">
          <Blocks blocks={omit(blocks, ["lead", "figure"])} />
        </div>
      </div>
    )
  }

  if (layout === "grid") {
    return (
      <div className="flex flex-col gap-10">
        <div
          className={cn(
            "grid gap-6 md:grid-cols-12 md:items-center",
            slide.isTitleHidden && "sr-only"
          )}
        >
          <Title className="text-4xl md:col-span-7 md:text-6xl">{title}</Title>
          <Figure blocks={blocks} className="h-56 md:col-span-5" />
        </div>
        <div className="flex flex-col gap-8">
          <Blocks blocks={omit(blocks, ["figure"])} />
        </div>
      </div>
    )
  }

  return (
    <div className="flex max-w-4xl flex-col gap-8">
      <Title className="text-5xl md:text-7xl">{title}</Title>
      <div className="flex max-w-3xl flex-col gap-6">
        <Blocks blocks={blocks} />
      </div>
    </div>
  )
}
