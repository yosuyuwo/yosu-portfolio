import { FadeInImage } from "@/app/_components/fade-in-image"
import { cn } from "@/lib/utils"

import {
  frameworkColumns,
  type ExampleBlock,
  type FrameworkItem,
  type RegionsBlock,
  type SlideBlock,
} from "@/lib/ciputra/deck"

import { AccentMark } from "./accent-mark"
import { SteppedVisual } from "./stepped-visual"
import { CompanyLogos } from "./company-logos"
import { CountUp } from "./count-up"
import { FinePrint } from "./fine-print"
import { SlideChart } from "./slide-chart"
import { HairlineFigure } from "./hairline-figure"
import { LessonMap } from "./lesson-map"
import { MockPage } from "./mock-page"
import { PageSketch } from "./page-sketch"
import { RegionSamples } from "./region-samples"
import { StagePortrait } from "./stage-portrait"
import { STAGE_DISPLAY } from "./stage-frame"

const FADE_BOTTOM =
  "[mask-image:linear-gradient(to_bottom,black_55%,transparent)]"

export function StageBlock({ block }: { block: SlideBlock }) {
  switch (block.kind) {
    case "lead":
      return (
        <p className="max-w-[52cqw] text-[1.9cqw] leading-[1.4] font-medium text-pretty">
          {block.text}
        </p>
      )
    case "text":
      return (
        <p className="max-w-[52cqw] text-[1.6cqw] leading-[1.5] text-pretty text-muted-foreground">
          {block.text}
        </p>
      )
    case "bullets":
      return (
        <ul className="flex flex-col">
          {block.items.map((item) => (
            <li
              key={item}
              className="border-t border-foreground/15 py-[1.4cqw] text-[1.7cqw] leading-[1.35] font-medium text-pretty"
            >
              {item}
            </li>
          ))}
        </ul>
      )
    case "framework":
      return block.isRows ? (
        <StageFrameworkRows items={block.items} />
      ) : (
        <StageFramework items={block.items} />
      )
    case "callout":
      return (
        <p className="flex max-w-[60cqw] gap-[1.2cqw] text-[1.7cqw] leading-[1.35] font-semibold tracking-[-0.015em] text-balance">
          <span
            aria-hidden
            className="mt-[0.9cqw] h-[0.15cqw] w-[2.4cqw] shrink-0 bg-current"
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
          isStage
        />
      )
    case "logos":
      return <CompanyLogos items={block.items} isStage />
    case "meta":
      return (
        <dl className="flex flex-col gap-[0.4cqw] text-[1.4cqw] leading-snug">
          {block.items.map((item) => (
            <div key={item.title}>
              <dt className="font-semibold">{item.title}</dt>
              <dd className="text-muted-foreground">{item.detail}</dd>
            </div>
          ))}
        </dl>
      )
    case "portrait":
      return <StagePortrait block={block} className="h-full" />
    case "stat":
      return (
        <div className="flex flex-col gap-[2cqw]">
          <p className="text-[22cqw] leading-[0.78] font-semibold tracking-[-0.075em] tabular-nums">
            <CountUp value={block.value} />
            <span className="align-top text-[7cqw] text-brand">
              {block.unit}
            </span>
          </p>
          <p className="max-w-[36cqw] text-[1.7cqw] leading-[1.35] font-medium text-pretty">
            {block.label}
          </p>
        </div>
      )
    case "figure":
      return <HairlineFigure name={block.name} label={block.label} />
    case "weights":
      return (
        <dl className="grid grid-cols-4 gap-x-[2cqw]">
          {block.items.map((item) => (
            <div
              key={item.label}
              className="flex flex-col gap-[1.2cqw] border-t border-foreground/30 pt-[1.4cqw]"
            >
              <dt className="text-[1.7cqw] font-medium">{item.label}</dt>
              <dd className="order-first text-[9cqw] leading-[0.8] font-semibold tracking-[-0.07em] tabular-nums">
                {item.value}
                <span className="ml-[0.4cqw] align-top text-[2.4cqw] tracking-normal">
                  {block.unit ?? "%"}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      )
    case "prizes":
      return (
        <ul className="flex flex-col gap-[1.2cqw]">
          {block.items.map((item) => (
            <li key={item.label} className="flex flex-col">
              <span className="text-[2.6cqw] leading-none font-semibold tracking-[-0.04em]">
                {item.label}
              </span>
              {item.fineprint && (
                <FinePrint
                  text={item.fineprint}
                  className="mt-[0.3cqw] text-[0.4cqw]"
                />
              )}
            </li>
          ))}
        </ul>
      )
    case "map":
      return <LessonMap items={block.items} active={block.active} isStage />
    case "page":
      return (
        <PageSketch bands={block.bands} isFeatured={block.isFeatured} isStage />
      )
    case "regions":
      return <StageRegions block={block} />
    case "mock":
      return <MockPage page={block.page} />
    case "example":
      return <StageExample block={block} />
    case "chat":
    case "app":
    case "context":
      return <SteppedVisual block={block} isStage />
  }
}

function StageFramework({ items }: { items: readonly FrameworkItem[] }) {
  const columns = frameworkColumns(items.length)
  return (
    <dl
      className="grid gap-x-[2.4cqw] gap-y-[2cqw]"
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
    >
      {items.map((item) => (
        <div
          key={item.label}
          className="flex flex-col gap-[0.8cqw] border-t border-foreground/25 pt-[1.2cqw]"
        >
          {item.image && (
            <div className="relative aspect-[16/10] w-full overflow-hidden squircle-lg">
              <FadeInImage
                src={item.image.src}
                alt={item.image.alt}
                width={item.image.width}
                height={item.image.height}
                sizes="30vw"
                unoptimized
                className="size-full object-cover"
              />
            </div>
          )}
          <dt className="text-[2.2cqw] leading-none font-semibold tracking-[-0.04em]">
            {item.accent && (
              <AccentMark accent={item.accent} className="mr-[0.3em]" />
            )}
            {item.label}
          </dt>
          <dd className="text-[1.5cqw] leading-[1.35] font-medium text-pretty">
            {item.text}
          </dd>
          {item.example && (
            <dd className="mt-auto text-[1.25cqw] leading-[1.4] text-pretty text-muted-foreground">
              {item.example}
            </dd>
          )}
        </div>
      ))}
    </dl>
  )
}

function StageFrameworkRows({ items }: { items: readonly FrameworkItem[] }) {
  return (
    <dl className="flex flex-col">
      {items.map((item) => (
        <div
          key={item.label}
          className="grid grid-cols-8 gap-x-[2cqw] border-t border-foreground/25 py-[1.4cqw]"
        >
          <dt className="col-span-2 text-[2.2cqw] leading-none font-semibold tracking-[-0.04em]">
            {item.accent && (
              <AccentMark accent={item.accent} className="mr-[0.3em]" />
            )}
            {item.label}
          </dt>
          <dd className="col-span-3 text-[1.5cqw] leading-[1.35] font-medium text-pretty">
            {item.text}
          </dd>
          {item.example && (
            <dd className="col-span-3 text-[1.25cqw] leading-[1.4] text-pretty text-muted-foreground">
              {item.example}
            </dd>
          )}
        </div>
      ))}
    </dl>
  )
}

function StageRegions({ block }: { block: RegionsBlock }) {
  return (
    <div className="grid h-full min-h-0 grid-cols-2 gap-x-[4cqw]">
      {block.items.map((item) => (
        <section
          key={item.label}
          className="flex min-h-0 flex-col gap-[1.4cqw] border-t border-foreground/25 pt-[1.4cqw]"
        >
          <h3 className="text-[2.6cqw] leading-none font-semibold tracking-[-0.04em]">
            {item.accent && (
              <AccentMark accent={item.accent} className="mr-[0.3em]" />
            )}
            {item.label}
          </h3>
          <p className="text-[1.6cqw] leading-[1.35] font-medium text-pretty">
            {item.text}
          </p>
          <ul className="flex flex-col gap-[0.5cqw] text-[1.3cqw] leading-[1.35] text-muted-foreground">
            {item.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <RegionSamples region={item.region} className="mt-auto pt-[1cqw]" />
        </section>
      ))}
    </div>
  )
}

function StageExample({ block }: { block: ExampleBlock }) {
  if (block.label) return <StageExamplePanel block={block} />
  return (
    <figure className="flex h-full min-h-0 flex-col gap-[0.8cqw]">
      <div className="relative flex min-h-0 flex-1 items-start justify-end">
        <FadeInImage
          src={block.src}
          alt={block.alt}
          width={block.width}
          height={block.height}
          sizes="70vw"
          unoptimized
          skeletonClassName="squircle-lg"
          className="h-auto max-h-full w-auto max-w-full squircle-lg border border-foreground/15"
        />
      </div>
      <figcaption className="text-right text-[1.1cqw] leading-snug text-muted-foreground">
        {block.credit}
      </figcaption>
    </figure>
  )
}

function StageExamplePanel({ block }: { block: ExampleBlock }) {
  return (
    <figure className="flex h-full min-h-0 flex-col gap-[1cqw]">
      <figcaption className="flex items-baseline justify-between gap-[1.6cqw]">
        <span className={cn(STAGE_DISPLAY, "text-[2.6cqw] leading-none")}>
          {block.label}
        </span>
        {block.credit && (
          <span className="text-[1.1cqw] text-muted-foreground">
            {block.credit}
          </span>
        )}
      </figcaption>
      <div
        className={cn(
          "relative min-h-0 flex-1 overflow-hidden squircle-lg border border-foreground/15",
          block.isFaded && FADE_BOTTOM
        )}
      >
        <FadeInImage
          src={block.src}
          alt={block.alt}
          fill
          sizes="45vw"
          unoptimized
          className="object-cover object-top"
        />
      </div>
    </figure>
  )
}
