import Image from "next/image"
import type { ReactNode } from "react"
import { ArrowUpRight } from "lucide-react"

import {
  frameworkColumns,
  type ExampleBlock,
  type LevelsPoll,
  type PollChoice,
  type SlideBlock,
  type SlidePoll,
} from "@/lib/ciputra/deck"
import { cn } from "@/lib/utils"

import { quizLetter, quizTileColor } from "../_lib/accent"
import { DISPLAY, HAIRLINE, RULE } from "../_lib/swiss"

import { AccentMark } from "./accent-mark"
import { SteppedVisual } from "./stepped-visual"
import { OptionMark } from "./option-mark"
import { CompanyLogos } from "./company-logos"
import { CountUp } from "./count-up"
import { FinePrint } from "./fine-print"
import { LessonMap } from "./lesson-map"
import { MockPage } from "./mock-page"
import { PageSketch } from "./page-sketch"
import { RegionSamples } from "./region-samples"
import { SlideChart } from "./slide-chart"

const WIDE_COLUMNS: Record<number, string> = {
  1: "@4xl:grid-cols-1",
  2: "@4xl:grid-cols-2",
  3: "@4xl:grid-cols-3",
}

export function SlideBlockView({ block }: { block: SlideBlock }) {
  switch (block.kind) {
    case "lead":
      return (
        <p className="text-xl leading-snug font-medium text-balance md:text-2xl">
          {block.text}
        </p>
      )
    case "text":
      return (
        <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
          {block.text}
        </p>
      )
    case "bullets":
      return (
        <ul className="flex flex-col">
          {block.items.map((item) => (
            <li
              key={item}
              className="border-t border-foreground/20 py-3 text-base leading-snug font-medium text-pretty md:text-lg"
            >
              {item}
            </li>
          ))}
        </ul>
      )
    case "framework":
      return (
        <div className="@container">
          <dl
            className={cn(
              "grid gap-x-4 gap-y-8 @md:grid-cols-2",
              block.isRows
                ? "@md:grid-cols-1"
                : WIDE_COLUMNS[frameworkColumns(block.items.length)]
            )}
          >
            {block.items.map((item) => (
              <div key={item.label} className={cn("flex flex-col gap-2", RULE)}>
                {item.image && (
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    width={item.image.width}
                    height={item.image.height}
                    sizes="(min-width: 768px) 25vw, 100vw"
                    unoptimized
                    className="aspect-[16/10] w-full squircle object-cover"
                  />
                )}
                <dt className={cn(DISPLAY, "text-2xl leading-none")}>
                  {item.accent && (
                    <AccentMark accent={item.accent} className="mr-[0.3em]" />
                  )}
                  {item.label}
                </dt>
                <dd className="text-base leading-snug font-medium text-pretty">
                  {item.text}
                </dd>
                {item.example && (
                  <dd
                    className={cn(
                      "mt-auto pt-2 text-sm leading-relaxed text-pretty text-muted-foreground",
                      HAIRLINE
                    )}
                  >
                    {item.example}
                  </dd>
                )}
              </div>
            ))}
          </dl>
        </div>
      )
    case "callout":
      return (
        <p className="flex gap-3 text-base leading-snug font-semibold tracking-[-0.015em] text-balance md:text-lg">
          <span
            aria-hidden
            className="mt-[0.7em] h-0.5 w-6 shrink-0 bg-current"
          />
          {block.text}
        </p>
      )
    case "chart":
      return (
        <SlideChart
          title={block.title}
          bars={block.bars}
          source={block.source}
        />
      )
    case "logos":
      return <CompanyLogos items={block.items} />
    case "meta":
      return (
        <dl className="flex flex-col gap-1 text-base leading-snug md:text-lg">
          {block.items.map((item) => (
            <div key={item.title}>
              <dt className="font-semibold">{item.title}</dt>
              <dd className="text-muted-foreground">{item.detail}</dd>
            </div>
          ))}
        </dl>
      )
    case "portrait":
      return (
        <Image
          src={block.src}
          alt={block.alt}
          width={block.width}
          height={block.height}
          sizes="10rem"
          className="h-48 w-auto self-start bg-brand object-contain grayscale"
        />
      )
    case "stat":
      return (
        <p className="flex flex-col gap-3">
          <span className="text-8xl leading-[0.8] font-semibold tracking-[-0.075em] tabular-nums md:text-9xl">
            <CountUp value={block.value} />
            <span className="align-top text-4xl text-brand md:text-5xl">
              {block.unit}
            </span>
          </span>
          <span className="text-lg font-medium text-balance">
            {block.label}
          </span>
        </p>
      )
    case "figure":
      return null
    case "weights":
      return (
        <dl className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-4">
          {block.items.map((item) => (
            <div
              key={item.label}
              className={cn("flex flex-col gap-2", HAIRLINE, "pt-3")}
            >
              <dt className="text-base font-medium">{item.label}</dt>
              <dd className="order-first text-6xl leading-[0.8] font-semibold tracking-[-0.07em] tabular-nums">
                {item.value}
                <span className="ml-1 align-top text-xl tracking-normal">
                  {block.unit ?? "%"}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      )
    case "prizes":
      return (
        <ul className="flex flex-col gap-3">
          {block.items.map((item) => (
            <li key={item.label} className="flex flex-col">
              <span
                className={cn(DISPLAY, "text-2xl leading-none md:text-3xl")}
              >
                {item.label}
              </span>
              {item.fineprint && (
                <FinePrint text={item.fineprint} className="mt-1 text-[7px]" />
              )}
            </li>
          ))}
        </ul>
      )
    case "map":
      return <LessonMap items={block.items} active={block.active} />
    case "page":
      return <PageSketch bands={block.bands} isFeatured={block.isFeatured} />
    case "regions":
      return (
        <div className="grid gap-10 md:grid-cols-2">
          {block.items.map((item) => (
            <section
              key={item.label}
              className={cn("flex flex-col gap-3", RULE)}
            >
              <h3 className={cn(DISPLAY, "text-2xl leading-none")}>
                {item.accent && (
                  <AccentMark accent={item.accent} className="mr-[0.3em]" />
                )}
                {item.label}
              </h3>
              <p className="text-base leading-snug font-medium text-pretty">
                {item.text}
              </p>
              <ul className="flex flex-col gap-1 text-sm leading-relaxed text-muted-foreground">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className="@container">
                <RegionSamples region={item.region} className="gap-2" />
              </div>
            </section>
          ))}
        </div>
      )
    case "mock":
      return (
        <div className="h-[32rem] max-w-sm">
          <MockPage page={block.page} />
        </div>
      )
    case "example": {
      if (block.label) return <LabelledExample block={block} />
      const image = (
        <Image
          src={block.src}
          alt={block.alt}
          width={block.width}
          height={block.height}
          sizes="(min-width: 768px) 40vw, 100vw"
          unoptimized
          className="w-full squircle border border-foreground/15"
        />
      )
      if (!block.href) {
        return (
          <figure className="flex flex-col gap-2">
            {image}
            <figcaption className="text-sm text-muted-foreground">
              {block.credit}
            </figcaption>
          </figure>
        )
      }
      return (
        <figure className="flex flex-col gap-3">
          <a
            href={block.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Buka ${block.credit}`}
          >
            {image}
          </a>
          <figcaption>
            <a
              href={block.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-base font-semibold underline underline-offset-4"
            >
              Buka {block.credit}
              <ArrowUpRight aria-hidden className="size-4" />
            </a>
          </figcaption>
        </figure>
      )
    }
    case "chat":
    case "app":
    case "context":
      return <SteppedVisual block={block} />
  }
}

type PollOptionsProps = {
  poll: SlidePoll
  renderAction?: (choice: PollChoice) => ReactNode
  hiddenCount?: number
}

export function PollOptions({
  poll,
  renderAction,
  hiddenCount = 0,
}: PollOptionsProps) {
  if (poll.kind === "levels") {
    return (
      <LevelOptions
        poll={poll}
        renderAction={renderAction}
        hiddenCount={hiddenCount}
      />
    )
  }

  if (poll.kind === "choice" && poll.options.length > 2) {
    return (
      <ul className="flex flex-col gap-2">
        {poll.options.map((option) => (
          <li
            key={option.id}
            className="flex items-center justify-between gap-4 squircle-lg bg-foreground/[0.04] px-4 py-3"
          >
            <div className="flex min-w-0 items-center gap-3">
              {poll.options.some((item) => item.mark) && (
                <OptionMark mark={option.mark} className="size-7" />
              )}
              <div className="flex min-w-0 flex-col gap-0.5">
                <span
                  className={cn(DISPLAY, "text-xl leading-tight md:text-2xl")}
                >
                  {option.label}
                </span>
                {option.products && (
                  <span className="text-sm leading-snug text-pretty text-muted-foreground">
                    {option.products.join(" · ")}
                  </span>
                )}
                {option.hint && (
                  <span className="text-sm leading-snug text-pretty text-muted-foreground">
                    {option.hint}
                  </span>
                )}
              </div>
            </div>
            {renderAction?.(option.id)}
          </li>
        ))}
      </ul>
    )
  }

  if (poll.kind === "choice") {
    return (
      <div className="grid gap-x-4 gap-y-8 sm:grid-cols-2">
        {poll.options.map((option) => (
          <article
            key={option.id}
            className="flex flex-col gap-4 border-t-2 border-foreground pt-3"
          >
            <div className="flex flex-col gap-1">
              <h3 className={cn(DISPLAY, "text-2xl leading-tight md:text-3xl")}>
                {option.label}
              </h3>
              {option.hint && (
                <p className="text-sm text-muted-foreground">{option.hint}</p>
              )}
            </div>
            {renderAction?.(option.id)}
          </article>
        ))}
      </div>
    )
  }

  if (poll.kind === "quiz") {
    return (
      <div className="flex flex-col gap-6">
        {poll.questions.map((question, number) => (
          <section key={question.id} className="flex flex-col gap-3">
            {poll.questions.length > 1 && (
              <h3 className="font-semibold">
                {number + 1}. {question.question}
              </h3>
            )}
            <ol className="grid grid-cols-2 gap-3">
              {question.options.map((option, index) => (
                <li
                  key={option.id}
                  className="flex flex-col gap-3 squircle bg-card p-3"
                >
                  <span className="flex items-start gap-2">
                    <span
                      className="flex size-6 shrink-0 items-center justify-center rounded-sm text-sm font-semibold text-white"
                      style={{ backgroundColor: quizTileColor(index) }}
                    >
                      {quizLetter(index)}
                    </span>
                    <span className={cn(DISPLAY, "text-lg leading-tight")}>
                      {option.label}
                    </span>
                  </span>
                  {renderAction?.(option.id)}
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    )
  }

  const options = [
    {
      choice: "a" as const,
      label: "Answer A",
      option: poll.a,
    },
    {
      choice: "b" as const,
      label: "Answer B",
      option: poll.b,
    },
  ]
  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm text-muted-foreground">
        Task: <span className="font-medium text-foreground">{poll.task}</span>
      </p>
      <div className="grid gap-x-4 gap-y-8 md:grid-cols-2">
        {options.map(({ choice, label, option }) => (
          <article
            key={choice}
            className="flex flex-col gap-4 border-t-2 border-foreground pt-3"
          >
            <h3
              aria-label={label}
              className={cn(DISPLAY, "text-5xl leading-none")}
            >
              {choice.toUpperCase()}
            </h3>
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                Prompt
              </p>
              <p className="mt-1 border-l-2 border-foreground/20 pl-3 font-mono text-[13px] leading-relaxed text-muted-foreground">
                {option.prompt}
              </p>
            </div>
            <div className="flex-1">
              <p className="text-xs font-medium text-muted-foreground">
                AI answer
              </p>
              <p className="mt-1 text-[15px] leading-relaxed">
                {option.output}
              </p>
            </div>
            {renderAction?.(choice)}
          </article>
        ))}
      </div>
    </div>
  )
}

function LevelOptions({
  poll,
  renderAction,
  hiddenCount,
}: {
  poll: LevelsPoll
  renderAction?: (choice: PollChoice) => ReactNode
  hiddenCount: number
}) {
  return (
    <ol className="flex flex-col gap-2">
      {poll.options.map((option, index) => (
        <li
          key={option.id}
          className="grid animate-in grid-cols-[2rem_minmax(0,1fr)] items-center gap-x-3 gap-y-2 squircle-lg bg-foreground/[0.04] px-4 py-3 duration-normal ease-out-expo fade-in-0 slide-in-from-bottom-2 md:grid-cols-12 md:gap-x-6 md:py-4"
        >
          <span className="text-sm font-medium text-muted-foreground tabular-nums md:col-span-1">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3
            className={cn(
              DISPLAY,
              "text-xl leading-tight md:col-span-3 md:text-2xl"
            )}
          >
            {option.label}
          </h3>
          <div className="col-start-2 flex flex-col gap-1 md:col-span-6 md:col-start-auto">
            <p className="text-base leading-snug font-medium text-pretty">
              {option.text}
            </p>
            <p className="text-sm leading-relaxed text-pretty text-muted-foreground">
              {option.example}
            </p>
          </div>
          {renderAction && (
            <div className="col-start-2 md:col-span-2 md:col-start-auto">
              {renderAction(option.id)}
            </div>
          )}
        </li>
      ))}
      {Array.from({ length: hiddenCount }, (_, position) => (
        <li
          key={`hidden-${position}`}
          aria-hidden
          className="min-h-16 squircle-lg border border-dashed border-foreground/20"
        />
      ))}
    </ol>
  )
}

type Props = {
  title: string
  blocks: readonly SlideBlock[]
  poll?: SlidePoll | null
  pollSlot?: ReactNode
  className?: string
  titleId?: string
  titleClassName?: string
}

export function SlideView({
  title,
  blocks,
  poll,
  pollSlot,
  className,
  titleId,
  titleClassName,
}: Props) {
  return (
    <section className={cn("flex flex-col gap-5", className)}>
      <h2
        id={titleId}
        className={cn(
          DISPLAY,
          "text-3xl leading-[1.02] md:text-4xl",
          titleClassName
        )}
      >
        {title}
      </h2>
      {blocks.map((block, index) => (
        <SlideBlockView key={`${block.kind}-${index}`} block={block} />
      ))}
      {poll && (pollSlot ?? <PollOptions poll={poll} />)}
    </section>
  )
}

function LabelledExample({ block }: { block: ExampleBlock }) {
  const caption = block.href ? (
    <a
      href={block.href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 text-sm font-semibold underline underline-offset-4"
    >
      Buka {block.credit}
      <ArrowUpRight aria-hidden className="size-4" />
    </a>
  ) : (
    <span className="text-sm text-muted-foreground">{block.credit}</span>
  )
  return (
    <figure className="flex flex-col gap-3">
      <p className={cn(DISPLAY, "text-3xl leading-none")}>{block.label}</p>
      <div
        className={cn(
          "relative aspect-[4/3] overflow-hidden squircle border border-foreground/15",
          block.isFaded &&
            "[mask-image:linear-gradient(to_bottom,black_55%,transparent)]"
        )}
      >
        <Image
          src={block.src}
          alt={block.alt}
          fill
          sizes="(min-width: 768px) 45vw, 100vw"
          unoptimized
          className="object-cover object-top"
        />
      </div>
      {block.credit && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
