import type { ReactNode } from "react"

import { AI_GUIDES, type AiGuide } from "@/lib/ciputra/ai-guides"
import { CHEATSHEET_GROUPS } from "@/lib/ciputra/cheatsheet"
import { INSPIRATION_GROUPS } from "@/lib/ciputra/inspiration"
import { PROMPT_EXAMPLES, PROMPT_PARTS } from "@/lib/ciputra/prompt-guide"
import { cn } from "@/lib/utils"

function displayUrl(href: string): string {
  return href.replace(/^https?:\/\/(www\.)?/, "")
}

function Section({
  title,
  description,
  className,
  children,
}: {
  title: string
  description: string
  className?: string
  children: ReactNode
}) {
  return (
    <section className={cn("flex flex-col gap-4", className)}>
      <div className="flex flex-col gap-1">
        <h2 className="font-serif text-3xl font-normal tracking-[-0.025em]">
          {title}
        </h2>
        <p className="text-sm text-pretty text-muted-foreground">
          {description}
        </p>
      </div>
      {children}
    </section>
  )
}

function Terms() {
  return (
    <Section
      title="Cheatsheet"
      description="The words from today. The AI uses the same ones, so they work in your prompts too."
    >
      <div className="gap-x-8 sm:columns-2 print:columns-2">
        {CHEATSHEET_GROUPS.map((group) => (
          <div
            key={group.id}
            className="mb-6 flex break-inside-avoid flex-col gap-2"
          >
            <h3 className="font-serif text-xl tracking-[-0.025em]">
              {group.title}
            </h3>
            <dl className="flex flex-col divide-y border-y">
              {group.terms.map((item) => (
                <div key={item.term} className="flex flex-col gap-0.5 py-2">
                  <dt className="text-sm font-semibold">{item.term}</dt>
                  <dd className="text-sm text-pretty text-muted-foreground">
                    {item.meaning}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </Section>
  )
}

function Prompting() {
  return (
    <Section
      title="Structured prompting"
      description="Four parts in one message. The more specific each part, the less you fix afterwards."
    >
      <dl className="grid break-inside-avoid gap-4 sm:grid-cols-2 print:grid-cols-4">
        {PROMPT_PARTS.map((part) => (
          <div
            key={part.label}
            className="flex flex-col gap-1 border-t border-foreground/25 pt-2"
          >
            <dt className="font-serif text-lg tracking-[-0.025em]">
              {part.label}
            </dt>
            <dd className="text-sm text-pretty">{part.text}</dd>
            <dd className="text-sm text-pretty text-muted-foreground italic">
              {part.example}
            </dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-col gap-3">
        {PROMPT_EXAMPLES.map((example) => (
          <article
            key={example.name}
            className="flex break-inside-avoid flex-col gap-2 squircle-lg border p-4"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="font-serif text-lg tracking-[-0.025em]">
                {example.name}
              </h3>
              <p className="text-sm text-muted-foreground">{example.use}</p>
            </div>
            <p className="squircle bg-muted p-3 font-mono text-xs leading-relaxed whitespace-pre-wrap">
              {example.text}
            </p>
          </article>
        ))}
      </div>
    </Section>
  )
}

function Guide({ guide }: { guide: AiGuide }) {
  return (
    <Section
      title={guide.title}
      className="break-inside-avoid"
      description={guide.description}
    >
      <div className="flex flex-col gap-1">
        <p className="text-pretty">{guide.meaning}</p>
        <p className="text-sm text-pretty text-muted-foreground italic">
          {guide.analogy}
        </p>
      </div>
      <div className="grid gap-x-8 gap-y-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] print:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <div className="flex break-inside-avoid flex-col gap-2">
          <h3 className="font-serif text-xl tracking-[-0.025em]">
            {guide.signsTitle}
          </h3>
          <ul className="flex flex-col divide-y border-y">
            {guide.signs.map((sign) => (
              <li key={sign} className="py-2 text-sm text-pretty">
                {sign}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="font-serif text-xl tracking-[-0.025em]">
            {guide.tipsTitle}
          </h3>
          <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2 print:grid-cols-2">
            {guide.tips.map((tip) => (
              <div
                key={tip.title}
                className="flex break-inside-avoid flex-col gap-1 border-t border-foreground/25 pt-2"
              >
                <dt className="text-sm font-semibold">{tip.title}</dt>
                <dd className="text-sm text-pretty text-muted-foreground">
                  {tip.text}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  )
}

function References() {
  return (
    <Section
      title="Inspiration"
      className="print:break-before-page"
      description="Find two or three sites whose feel fits your business, even from another industry. Note the theme, colours and style for the Feel line of your brief."
    >
      <div className="grid gap-x-8 gap-y-6 sm:grid-cols-3 print:grid-cols-3">
        {INSPIRATION_GROUPS.map((group) => (
          <div
            key={group.id}
            className="flex break-inside-avoid flex-col gap-2"
          >
            <h3 className="font-serif text-xl tracking-[-0.025em]">
              {group.title}
            </h3>
            <ul className="flex flex-col divide-y border-y">
              {group.sites.map((site) => (
                <li key={site.href} className="flex flex-col py-2">
                  <a
                    href={site.href}
                    className="text-sm font-semibold underline-offset-4 hover:underline"
                  >
                    {site.name}
                  </a>
                  <span className="text-sm text-muted-foreground">
                    {site.use}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {displayUrl(site.href)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

export function CheatsheetSheet() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-10 px-6 py-10 print:max-w-none print:gap-8 print:p-0">
      <header className="flex flex-col gap-1">
        <h1 className="font-serif text-5xl font-normal tracking-[-0.03em] text-balance print:text-4xl">
          Building Company Profile using AI
        </h1>
        <p className="text-muted-foreground">
          Terms, prompts, AI tips and references to keep.
        </p>
      </header>
      <Terms />
      <Prompting />
      {AI_GUIDES.map((guide) => (
        <Guide key={guide.id} guide={guide} />
      ))}
      <References />
    </main>
  )
}
