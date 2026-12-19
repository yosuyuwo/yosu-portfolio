"use client"

// blog-style article blocks for the case study.

import type { ReactNode } from "react"
import { ArrowRightIcon } from "lucide-react"

import { cn } from "@/lib/utils"

import { ZoomableImage } from "../../zoomable-image"
import { ZoomableImageGroup } from "../../zoomable-image-group"
import type {
  CaseStudy,
  CaseStudyFigure,
  CaseStudyStep,
} from "../../../_types/case-study"
import { AskHow } from "./ask-how"

const PROSE =
  "flex max-w-[65ch] flex-col gap-7 text-[1.0625rem] leading-[1.75] tracking-[-0.01em] text-pretty text-foreground/80 md:text-lg"
const H2 =
  "font-serif text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.05] tracking-[-0.025em] text-balance"
const H3 =
  "text-[1.375rem] leading-snug font-medium tracking-[-0.025em] text-balance md:text-[1.625rem]"

function Section({
  id,
  heading,
  children,
}: {
  id: string
  heading: string
  children: ReactNode
}) {
  return (
    <section id={id} className="flex scroll-mt-24 flex-col gap-10 md:gap-14">
      <h2 className={H2}>{heading}</h2>
      {children}
    </section>
  )
}

function Prose({ paragraphs }: { paragraphs: readonly string[] }) {
  return (
    <div className={PROSE}>
      {paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  )
}

function Steps({ steps }: { steps: readonly CaseStudyStep[] }) {
  return (
    <ol className="grid gap-3 md:grid-cols-2">
      {steps.map((step) => (
        <li
          key={step.title}
          className="flex flex-col gap-3 squircle-lg bg-muted p-6 md:p-8"
        >
          <span className="text-lg font-medium tracking-[-0.02em]">
            {step.title}
          </span>
          <span className="text-base leading-relaxed text-muted-foreground">
            {step.detail}
          </span>
        </li>
      ))}
    </ol>
  )
}

function Figure({ index, figure }: { index: number; figure: CaseStudyFigure }) {
  return (
    <figure className="flex flex-col gap-3">
      <ZoomableImage index={index} sizes="(max-width: 1024px) 100vw, 60vw" />
      <figcaption className="text-sm text-muted-foreground">
        {figure.caption}
      </figcaption>
    </figure>
  )
}

export function OverviewBlock({ study }: { study: CaseStudy }) {
  const { overview } = study
  return (
    <Section id="overview" heading="Overview">
      <p className="max-w-[40ch] text-xl leading-[1.4] tracking-[-0.025em] text-pretty md:text-[1.625rem]">
        {overview.lead}
      </p>
      <Prose paragraphs={overview.body} />
      <dl className="mt-4 grid gap-8 border-y border-border py-8 sm:grid-cols-3">
        {overview.facts.map((fact) => (
          <div key={fact.label} className="flex flex-col gap-1">
            <dt className="text-sm text-muted-foreground">{fact.label}</dt>
            <dd className="text-base">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

export function ProblemBlock({ study }: { study: CaseStudy }) {
  return (
    <Section id="problem" heading="The problem">
      <Prose paragraphs={study.problem} />
    </Section>
  )
}

export function AudienceBlock({ study }: { study: CaseStudy }) {
  const { flow } = study.audience
  return (
    <Section id="audience" heading="Who it's for">
      <Prose paragraphs={study.audience.body} />
      <figure className="flex flex-col gap-3">
        <ol className="flex flex-wrap items-center gap-x-3 gap-y-3 squircle-lg bg-muted p-5 text-sm md:p-8">
          {flow.map((step, i) => (
            <li key={step} className="flex items-center gap-2.5">
              <span className="squircle bg-background px-3 py-2">{step}</span>
              {i < flow.length - 1 ? (
                <ArrowRightIcon
                  aria-hidden
                  className="size-4 text-muted-foreground"
                />
              ) : null}
            </li>
          ))}
        </ol>
        <figcaption className="text-sm text-muted-foreground">
          {study.audience.flowCaption}
        </figcaption>
      </figure>
    </Section>
  )
}

export function ResearchBlock({ study }: { study: CaseStudy }) {
  const { research } = study
  if (!research) return null
  return (
    <Section id="research" heading="Research">
      <Prose paragraphs={[research.intro]} />
      <ol className="flex flex-col">
        {research.findings.map((f) => (
          <li
            key={f.seen}
            className="grid gap-3 border-t border-border py-8 last:border-b md:grid-cols-2 md:gap-12"
          >
            <p className="text-base leading-relaxed text-muted-foreground">
              {f.seen}
            </p>
            <p className="text-base leading-relaxed">{f.changed}</p>
          </li>
        ))}
      </ol>
      <blockquote className="max-w-[24ch] py-10 font-serif text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.1] tracking-[-0.025em] text-balance">
        {research.insight}
      </blockquote>
    </Section>
  )
}

export function DecisionsBlock({
  study,
  after,
}: {
  study: CaseStudy
  after?: ReactNode
}) {
  const figures = study.decisions.flatMap((d) => (d.figure ? [d.figure] : []))
  const figureIndexOf = (i: number) =>
    study.decisions.slice(0, i).filter((d) => d.figure).length

  return (
    <Section id="decisions" heading="Decisions">
      <ZoomableImageGroup images={figures}>
        <div className="flex flex-col gap-28 md:gap-40">
          {study.decisions.map((d, i) => {
            return (
              <article
                key={d.id}
                id={d.id}
                className="flex scroll-mt-24 flex-col gap-8"
              >
                <h3 className={H3}>{d.heading}</h3>
                <Prose paragraphs={d.body} />
                {d.ask ? <AskHow question={d.ask} /> : null}
                {d.steps ? (
                  <div className="mt-6">
                    <Steps steps={d.steps} />
                  </div>
                ) : null}
                {d.figure ? (
                  <div className="mt-6">
                    <Figure index={figureIndexOf(i)} figure={d.figure} />
                  </div>
                ) : null}
              </article>
            )
          })}
        </div>
      </ZoomableImageGroup>
      {after}
    </Section>
  )
}

export function OutcomeBlock({ study }: { study: CaseStudy }) {
  return (
    <Section id="outcome" heading="Outcome">
      <dl className="grid gap-10 py-4 sm:grid-cols-3 sm:gap-8">
        {study.outcome.numbers.map((n) => (
          <div
            key={n.label}
            className="flex flex-col-reverse justify-end gap-2"
          >
            <dt className="text-sm leading-snug text-muted-foreground">
              {n.label}
            </dt>
            <dd
              className={cn(
                "font-serif text-[clamp(2.5rem,4.5vw,3.5rem)] leading-none tracking-[-0.03em]"
              )}
            >
              {n.value}
            </dd>
          </div>
        ))}
      </dl>
      <Prose paragraphs={study.outcome.body} />
    </Section>
  )
}
