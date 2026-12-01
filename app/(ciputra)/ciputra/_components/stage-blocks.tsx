import Image from "next/image"

import type { SlideBlock } from "@/lib/ciputra/deck"

import { AccentMark } from "./accent-mark"
import { SteppedVisual } from "./stepped-visual"
import { CompanyLogos } from "./company-logos"
import { CountUp } from "./count-up"
import { FinePrint } from "./fine-print"
import { SlideChart } from "./slide-chart"
import { HairlineFigure } from "./hairline-figure"
import { LessonMap } from "./lesson-map"
import { StagePortrait } from "./stage-portrait"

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
      return (
        <dl
          className="grid gap-x-[2.4cqw]"
          style={{
            gridTemplateColumns: `repeat(${block.items.length}, minmax(0, 1fr))`,
          }}
        >
          {block.items.map((item) => (
            <div
              key={item.label}
              className="flex flex-col gap-[1cqw] border-t border-foreground/25 pt-[1.4cqw]"
            >
              {item.image && (
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  width={item.image.width}
                  height={item.image.height}
                  sizes="30vw"
                  unoptimized
                  className="aspect-[16/10] w-full squircle-lg object-cover"
                />
              )}
              <dt className="text-[2.4cqw] leading-none font-semibold tracking-[-0.04em]">
                {item.accent && (
                  <AccentMark accent={item.accent} className="mr-[0.3em]" />
                )}
                {item.label}
              </dt>
              <dd className="text-[1.6cqw] leading-[1.35] font-medium text-pretty">
                {item.text}
              </dd>
              <dd className="mt-auto pt-[1cqw] text-[1.3cqw] leading-[1.45] text-pretty text-muted-foreground">
                {item.example}
              </dd>
            </div>
          ))}
        </dl>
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
    case "chat":
    case "app":
    case "context":
      return <SteppedVisual block={block} isStage />
  }
}
