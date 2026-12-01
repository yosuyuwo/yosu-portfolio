import type { Metadata } from "next"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { CHEATSHEETS } from "@/lib/ciputra/cheatsheet"
import {
  CHEATSHEET_LANGS,
  cheatsheetPath,
  toCheatsheetLang,
  type CheatsheetLang,
} from "@/lib/ciputra/handout"
import { cn } from "@/lib/utils"

import { AccentMark } from "../../_components/accent-mark"
import { PrintToolbar } from "../_components/print-toolbar"
import { requireHandoutViewer } from "../_lib/require-handout-viewer"

export const metadata: Metadata = { title: "4D Framework cheatsheet" }

const A4_PAGE = "@page{size:A4;margin:14mm}"
const LANG_LABELS: Record<CheatsheetLang, string> = {
  en: "English",
  id: "Bahasa",
}

type Props = {
  searchParams: Promise<{ lang?: string | string[] }>
}

export default async function CheatsheetDownloadPage({ searchParams }: Props) {
  await requireHandoutViewer()
  const lang = toCheatsheetLang((await searchParams).lang)
  const sheet = CHEATSHEETS[lang]

  return (
    <>
      <style>{A4_PAGE}</style>
      <PrintToolbar title="4D Framework cheatsheet">
        <nav aria-label="Language" className="flex gap-1">
          {CHEATSHEET_LANGS.map((option) => (
            <Link
              key={option}
              href={cheatsheetPath(option)}
              aria-current={option === lang ? "page" : undefined}
              className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }),
                "text-muted-foreground aria-[current=page]:bg-muted aria-[current=page]:text-foreground"
              )}
            >
              {LANG_LABELS[option]}
            </Link>
          ))}
        </nav>
      </PrintToolbar>
      <main
        lang={lang}
        className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-6 py-10 print:max-w-none print:gap-6 print:p-0"
      >
        <header className="flex flex-col gap-2">
          <h1 className="font-serif text-5xl font-normal tracking-[-0.03em]">
            {sheet.title}
          </h1>
          <p className="text-lg text-pretty text-muted-foreground">
            {sheet.intro}
          </p>
        </header>

        <ol className="grid gap-4 sm:grid-cols-2 print:grid-cols-2">
          {sheet.parts.map((part) => (
            <li
              key={part.label}
              className="flex break-inside-avoid flex-col gap-3 squircle-lg bg-muted/60 p-5"
            >
              <div>
                <h2 className="flex items-center gap-2 text-2xl font-semibold tracking-[-0.03em]">
                  <AccentMark accent={part.accent} />
                  {part.label}
                </h2>
                <p className="mt-1 font-serif text-xl">{part.summary}</p>
              </div>
              <ul className="flex flex-col gap-1.5 text-sm leading-snug">
                {part.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span aria-hidden className="text-muted-foreground">
                      –
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <p className="mt-auto squircle bg-background px-3 py-2 text-sm font-medium">
                {part.check}
              </p>
            </li>
          ))}
        </ol>

        <section className="flex break-inside-avoid flex-col gap-3">
          <h2 className="font-serif text-3xl font-normal tracking-[-0.025em]">
            {sheet.promptTitle}
          </h2>
          <dl className="grid gap-3 sm:grid-cols-4 print:grid-cols-4">
            {sheet.prompt.map((part) => (
              <div key={part.label} className="flex flex-col gap-1">
                <dt className="font-semibold">{part.label}</dt>
                <dd className="text-sm leading-snug text-muted-foreground">
                  {part.example}
                </dd>
              </div>
            ))}
          </dl>
          <p className="text-sm text-pretty">{sheet.skillNote}</p>
        </section>

        <p className="text-xs text-muted-foreground">{sheet.source}</p>
      </main>
    </>
  )
}
