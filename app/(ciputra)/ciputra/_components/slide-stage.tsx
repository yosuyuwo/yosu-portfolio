import type { ReactNode } from "react"

import {
  slideLayout,
  type PollCounts,
  type SlideLayout,
  type SlideBlock,
  type SlidePoll,
  type Accent,
  type SlideTone,
  isSteppedBlock,
} from "@/lib/ciputra/deck"
import { cn } from "@/lib/utils"

import { toneAccent } from "../_lib/accent"

import { HairlineFigure } from "./hairline-figure"
import { AccentMark } from "./accent-mark"
import { StageBlock } from "./stage-blocks"
import { StagePoll } from "./stage-poll"
import type { StageQuizRound } from "./stage-quiz"
import { StageFrame, STAGE_DISPLAY } from "./stage-frame"
import { SteppedNote, SteppedVisual } from "./stepped-visual"
import { StagePortrait } from "./stage-portrait"

export type StageSlide = {
  title: string
  isTitleHidden?: boolean
  tone?: SlideTone
  accent?: Accent | null
  blocks: readonly SlideBlock[]
  poll?: SlidePoll | null
}

type Props = {
  slide: StageSlide
  index: number
  count: number
  results?: PollCounts | null
  revealed?: number
  quizRound?: StageQuizRound | null
  className?: string
}

const DISPLAY = STAGE_DISPLAY

export function SlideStage({
  slide,
  index,
  count,
  results,
  revealed,
  quizRound,
  className,
}: Props) {
  const progress = count > 0 ? (index + 1) / count : 0
  return (
    <StageFrame
      tone={slide.tone ?? "paper"}
      meta={`${String(index + 1).padStart(2, "0")} / ${count}`}
      progress={progress}
      backdrop={<StageBackdrop slide={slide} />}
      className={className}
    >
      <div className="grid min-h-0 flex-1 grid-cols-12 gap-x-[2cqw]">
        <SlideBody
          slide={slide}
          results={results}
          revealed={revealed}
          quizRound={quizRound}
        />
      </div>
    </StageFrame>
  )
}

type BodyProps = {
  slide: StageSlide
  results?: PollCounts | null
  revealed?: number
  quizRound?: StageQuizRound | null
}

function SlideBody({ slide, results, revealed, quizRound }: BodyProps) {
  const layout = slideLayout(slide)
  const { blocks, poll } = slide
  const title = (
    <>
      {slide.accent && slide.tone !== slide.accent && (
        <AccentMark accent={slide.accent} className="mr-[0.25em]" />
      )}
      {slide.title}
    </>
  )

  if (layout === "poll" && poll?.kind === "quiz") {
    // a revealed case board needs the whole stage, and each card already repeats its question
    const isCaseRevealed =
      poll.questions.length > 1 && Boolean(quizRound?.isRevealed)
    const setup = isCaseRevealed
      ? []
      : blocks.flatMap((block) =>
          block.kind === "lead" || block.kind === "text" ? [block.text] : []
        )
    const sketch = isCaseRevealed ? [] : pick(blocks, ["page", "mock"])
    const isMock = sketch.some((block) => block.kind === "mock")
    const sketchSpan = isMock ? "col-span-4" : "col-span-3"
    const bodySpan = isMock ? "col-span-8" : "col-span-9"
    return (
      <>
        {sketch.length > 0 && (
          <div className={cn(sketchSpan, "flex min-h-0 flex-col")}>
            {renderBlocks(sketch)}
          </div>
        )}
        <div
          className={cn(
            "flex min-h-0 flex-col gap-[2cqw]",
            sketch.length > 0 ? bodySpan : "col-span-12"
          )}
        >
          <div className="flex flex-col gap-[1.2cqw]">
            <h2
              className={cn(
                DISPLAY,
                "max-w-[80cqw] text-[3.4cqw] leading-[1.04]"
              )}
            >
              {title}
            </h2>
            {setup.map((text) => (
              <p
                key={text}
                className="max-w-[70cqw] text-[1.7cqw] leading-snug text-pretty text-muted-foreground"
              >
                {text}
              </p>
            ))}
            {pick(blocks, ["chat"]).map((block, position) => (
              <div key={`chat-${position}`} className="max-w-[62cqw]">
                <StageBlock block={block} />
              </div>
            ))}
            {poll.question !== slide.title && !isCaseRevealed && (
              <p className="text-[1.9cqw] leading-snug font-semibold">
                {poll.question}
              </p>
            )}
          </div>
          <StagePoll
            poll={poll}
            results={results}
            quizRound={quizRound}
            slideAccent={toneAccent(slide.tone)}
          />
        </div>
      </>
    )
  }

  if (layout === "poll" && poll) {
    return (
      <div className="col-span-12 flex min-h-0 flex-col gap-[2.2cqw]">
        <div className="grid grid-cols-12 items-end gap-x-[2cqw]">
          <h2 className={cn(DISPLAY, "col-span-8 text-[4cqw] leading-[1]")}>
            {title}
          </h2>
          <p className="col-span-3 col-start-10 text-[1.4cqw] leading-snug text-pretty text-muted-foreground">
            {poll.question}
          </p>
        </div>
        <StagePoll poll={poll} results={results} revealed={revealed} />
      </div>
    )
  }

  if (layout === "chat") {
    const stepped = blocks.find(isSteppedBlock)
    return (
      <>
        <div className="col-span-4 flex flex-col gap-[2.4cqw]">
          <h2 className={cn(DISPLAY, "text-[3.4cqw] leading-[1.02]")}>
            {title}
          </h2>
          {stepped && (
            <SteppedNote
              block={stepped}
              revealed={revealed}
              className="text-[1.7cqw] leading-[1.4] font-medium text-pretty"
            />
          )}
          <div className="mt-auto flex flex-col gap-[2cqw]">
            {renderBlocks(blocks.filter((block) => !isSteppedBlock(block)))}
          </div>
        </div>
        <div className="col-span-8 flex min-h-0 flex-col justify-center">
          {stepped && (
            <SteppedVisual block={stepped} revealed={revealed} isStage />
          )}
        </div>
      </>
    )
  }

  if (layout === "cover") {
    const meta = blocks.find((block) => block.kind === "meta")
    const isClosing = !blocks.some((block) => block.kind === "figure")
    return (
      <div
        className={cn(
          "col-span-12 grid min-h-0 grid-cols-12 gap-x-[2cqw]",
          isClosing
            ? "grid-rows-[minmax(0,1fr)_auto]"
            : "grid-rows-[auto_auto_minmax(0,1fr)]"
        )}
      >
        <h1
          className={cn(
            DISPLAY,
            "col-span-12",
            isClosing
              ? "text-[12cqw] leading-[0.88]"
              : "text-[6.4cqw] leading-[0.98]"
          )}
        >
          {title}
        </h1>
        {meta && (
          <dl
            className={cn(
              "flex",
              isClosing
                ? "col-span-12 flex-row flex-wrap gap-x-[5cqw] gap-y-[1cqw] self-end"
                : "col-span-6 mt-[2.6cqw] flex-col gap-[0.4cqw]"
            )}
          >
            {meta.items.map((item) => (
              <div key={item.title}>
                <dt className="text-[2cqw] leading-tight font-semibold tracking-[-0.02em]">
                  {item.title}
                </dt>
                <dd className="text-[1.4cqw] leading-snug text-muted-foreground">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    )
  }

  if (layout === "agenda") {
    const parts = blocks.flatMap((block) =>
      block.kind === "map" ? block.items : []
    )
    return (
      <div className="col-span-12 grid min-h-0 grid-cols-3 gap-x-[2cqw]">
        <h2 className="sr-only">{slide.title}</h2>
        {parts.map((part) => (
          <p
            key={part.label}
            className={cn(
              DISPLAY,
              "flex items-end border-l border-foreground/20 pb-[1cqw] pl-[1.6cqw] text-[6cqw] leading-[0.92]"
            )}
          >
            {part.label}
          </p>
        ))}
      </div>
    )
  }

  if (layout === "showcase") {
    const subtitles = blocks.flatMap((block) =>
      block.kind === "lead" ? [block.text] : []
    )
    const headings = blocks.flatMap((block) =>
      block.kind === "text" ? [block.text] : []
    )
    return (
      <>
        <div className="col-span-6 flex min-h-0 flex-col justify-between gap-[2cqw]">
          <div className="flex flex-col gap-[1cqw]">
            <h2 className={cn(DISPLAY, "text-[7cqw] leading-[0.92]")}>
              {title}
            </h2>
            {subtitles.map((text) => (
              <p
                key={text}
                className={cn(
                  DISPLAY,
                  "text-[3.2cqw] leading-none text-muted-foreground"
                )}
              >
                {text}
              </p>
            ))}
          </div>
          <div className="flex flex-col gap-[1cqw]">
            {headings.map((text) => (
              <p
                key={text}
                className={cn(
                  DISPLAY,
                  "pb-[0.6cqw] text-[2.8cqw] leading-[1.05]"
                )}
              >
                {text}
              </p>
            ))}
            {renderBlocks(pick(blocks, ["bullets", "framework"]))}
          </div>
        </div>
        <div className="col-span-6 min-h-0">
          {renderBlocks(pick(blocks, ["figure"]))}
        </div>
      </>
    )
  }

  if (layout === "section") {
    const isPartCover = blocks.some((block) => block.kind === "figure")
    return (
      <div className="col-span-12 grid min-h-0 grid-cols-12 grid-rows-[minmax(0,1fr)_auto] gap-x-[2cqw] gap-y-[3cqw]">
        <div className="col-span-7 flex flex-col justify-end gap-[2.4cqw]">
          <h2
            className={cn(
              DISPLAY,
              isPartCover
                ? "text-[10cqw] leading-[0.88]"
                : "text-[5.4cqw] leading-[0.95]"
            )}
          >
            {title}
          </h2>
          {renderBlocks(omit(blocks, ["map", "figure"]))}
        </div>
        <div className="col-span-12 row-start-2">
          {renderBlocks(pick(blocks, ["map"]))}
        </div>
      </div>
    )
  }

  if (layout === "profile") {
    const portrait = blocks.find((block) => block.kind === "portrait")
    return (
      <>
        {portrait && (
          <StagePortrait block={portrait} className="col-span-5 -mb-[4.4cqw]" />
        )}
        <div className="col-span-6 col-start-7 flex flex-col justify-end gap-[3.4cqw]">
          <h2 className={cn(DISPLAY, "text-[5.4cqw] leading-[0.95]")}>
            {title}
          </h2>
          {renderBlocks(omit(blocks, ["portrait"]))}
        </div>
      </>
    )
  }

  if (layout === "weights") {
    return (
      <div className="col-span-12 grid grid-cols-12 grid-rows-[auto_minmax(0,1fr)] gap-x-[2cqw]">
        <h2 className={cn(DISPLAY, "col-span-7 text-[5.4cqw] leading-[0.95]")}>
          {title}
        </h2>
        <div className="col-span-3 col-start-10 flex flex-col gap-[1.6cqw] pt-[0.8cqw]">
          {renderBlocks(omit(blocks, ["weights"]))}
        </div>
        <div className="col-span-12 row-start-2 self-end">
          {renderBlocks(pick(blocks, ["weights"]))}
        </div>
      </div>
    )
  }

  if (layout === "contrast") {
    return (
      <div className="col-span-12 flex min-h-0 flex-col gap-[2.4cqw]">
        <h2
          className={cn(
            DISPLAY,
            "max-w-[70cqw] text-[3.6cqw] leading-[1.02] text-balance"
          )}
        >
          {title}
        </h2>
        <div className="grid min-h-0 flex-1 grid-cols-2 gap-x-[2.4cqw]">
          {renderBlocks(pick(blocks, ["example"]))}
        </div>
      </div>
    )
  }

  if (layout === "example") {
    return (
      <>
        <div className="col-span-4 flex flex-col justify-end gap-[2.4cqw]">
          <h2 className={cn(DISPLAY, "text-[4cqw] leading-[0.98]")}>{title}</h2>
          {renderBlocks(omit(blocks, ["example"]))}
        </div>
        <div className="col-span-8 flex min-h-0 flex-col">
          {renderBlocks(pick(blocks, ["example"]))}
        </div>
      </>
    )
  }

  if (layout === "page") {
    return (
      <>
        <div className="col-span-3 flex min-h-0 flex-col">
          {renderBlocks(pick(blocks, ["page"]))}
        </div>
        <div className="col-span-8 col-start-5 flex flex-col justify-between gap-[3cqw]">
          <h2 className={cn(DISPLAY, "text-[4.2cqw] leading-[0.95]")}>
            {title}
          </h2>
          <div className="flex flex-col gap-[2.6cqw]">
            {renderBlocks(omit(blocks, ["page", "figure"]))}
          </div>
        </div>
      </>
    )
  }

  if (layout === "anatomy") {
    return (
      <>
        <div className="col-span-4 flex flex-col justify-end">
          <h2 className={cn(DISPLAY, "text-[4.2cqw] leading-[0.95]")}>
            {title}
          </h2>
        </div>
        <div className="col-span-4 flex min-h-0 flex-col">
          {renderBlocks(pick(blocks, ["page"]))}
        </div>
        <div className="col-span-3 col-start-10 flex flex-col justify-end gap-[1.6cqw]">
          {renderBlocks(omit(blocks, ["page", "figure"]))}
        </div>
      </>
    )
  }

  if (layout === "regions") {
    return (
      <div
        className={cn(
          "col-span-12 grid min-h-0 gap-y-[2.6cqw]",
          slide.isTitleHidden
            ? "grid-rows-[minmax(0,1fr)]"
            : "grid-rows-[auto_minmax(0,1fr)]"
        )}
      >
        <h2
          className={cn(
            DISPLAY,
            "max-w-[70cqw] text-[4.2cqw] leading-[0.95]",
            slide.isTitleHidden && "sr-only"
          )}
        >
          {title}
        </h2>
        <div className="min-h-0">{renderBlocks(pick(blocks, ["regions"]))}</div>
      </div>
    )
  }

  if (layout === "stat") {
    return (
      <>
        <div className="col-span-6 flex flex-col justify-end">
          {renderBlocks(pick(blocks, ["stat"]))}
        </div>
        <div className="col-span-5 col-start-8 flex flex-col justify-end gap-[3cqw]">
          <h2 className="text-[2.6cqw] leading-[1.1] font-semibold tracking-[-0.03em] text-balance">
            {title}
          </h2>
          {renderBlocks(omit(blocks, ["stat"]))}
        </div>
      </>
    )
  }

  if (layout === "split") {
    return (
      <>
        <div className="col-span-5 flex flex-col gap-[2.4cqw]">
          <h2 className={cn(DISPLAY, "text-[4.8cqw] leading-[0.95]")}>
            {title}
          </h2>
          {renderBlocks(pick(blocks, ["lead"]))}
        </div>
        <div className="col-span-6 col-start-7 flex flex-col justify-end gap-[3cqw]">
          {renderBlocks(omit(blocks, ["lead", "figure"]))}
        </div>
      </>
    )
  }

  if (layout === "grid") {
    return (
      <div
        className={cn(
          "col-span-12 flex flex-col gap-[3cqw]",
          slide.isTitleHidden ? "justify-center" : "justify-between"
        )}
      >
        <div
          className={cn(
            "grid grid-cols-12 gap-x-[2cqw]",
            slide.isTitleHidden && "sr-only"
          )}
        >
          <h2
            className={cn(DISPLAY, "col-span-7 text-[4.6cqw] leading-[0.95]")}
          >
            {title}
          </h2>
        </div>
        <div className="flex flex-col gap-[3cqw]">
          {renderBlocks(omit(blocks, ["figure"]))}
        </div>
      </div>
    )
  }

  return (
    <div className="col-span-10 flex flex-col justify-end gap-[3cqw]">
      <h2 className={cn(DISPLAY, "text-[6.4cqw] leading-[0.95]")}>{title}</h2>
      {renderBlocks(omit(blocks, ["figure"]))}
    </div>
  )
}

const BACKDROP_PLACEMENT: Partial<Record<SlideLayout, string>> = {
  cover: "-right-[4cqw] -bottom-[5cqw] h-[46cqw] w-[58cqw]",
  section: "-right-[4cqw] -top-[2cqw] h-[60cqw] w-[66cqw]",
}

function StageBackdrop({ slide }: { slide: StageSlide }) {
  const figure = slide.blocks.find((block) => block.kind === "figure")
  const placement = BACKDROP_PLACEMENT[slideLayout(slide)]
  if (!figure || !placement) return null
  return (
    <div className={cn("pointer-events-none absolute -z-10", placement)}>
      <HairlineFigure name={figure.name} label={figure.label} />
    </div>
  )
}

type Kind = SlideBlock["kind"]

function pick(blocks: readonly SlideBlock[], kinds: readonly Kind[]) {
  return blocks.filter((block) => kinds.includes(block.kind))
}

function omit(blocks: readonly SlideBlock[], kinds: readonly Kind[]) {
  return blocks.filter((block) => !kinds.includes(block.kind))
}

function renderBlocks(blocks: readonly SlideBlock[]): ReactNode {
  return blocks.map((block, position) => (
    <StageBlock key={`${block.kind}-${position}`} block={block} />
  ))
}
