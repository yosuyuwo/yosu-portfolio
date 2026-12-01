"use client"

import { Sparkles, Trophy } from "lucide-react"

import { SCORED_PARTS } from "@/lib/ciputra/champion"
import type { ChampionEntry } from "@/lib/ciputra/results"
import { cn } from "@/lib/utils"

import { useChampionResults } from "../_hooks/use-champion-results"
import { useChampionCopy } from "../_hooks/use-champion-copy"

import { Mascot } from "./mascot"

type EntryProps = {
  entry: ChampionEntry
  companies: Record<string, string>
}

function Breakdown({
  entry,
  className,
}: {
  entry: ChampionEntry
  className?: string
}) {
  const { partLabels } = useChampionCopy()
  return (
    <dl className={cn("flex gap-5 text-sm", className)}>
      {SCORED_PARTS.map((part) => (
        <div key={part}>
          <dt className="opacity-70">{partLabels[part]}</dt>
          <dd className="font-mono tabular-nums">{entry.points[part]}</dd>
        </div>
      ))}
      <div>
        <dt className="opacity-70">Quiz</dt>
        <dd className="font-mono tabular-nums">{entry.quiz}</dd>
      </div>
    </dl>
  )
}

function Champion({ entry, companies }: EntryProps) {
  return (
    <section className="flex flex-col gap-8 rounded-3xl bg-primary p-8 text-primary-foreground md:flex-row md:items-center md:p-12">
      <Mascot mascot={entry.team.mascot} className="size-32 shrink-0" />
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-2 text-lg opacity-80">
          <Trophy className="size-5" /> Champion
        </p>
        <h2 className="mt-2 font-serif text-6xl font-normal tracking-[-0.03em] text-balance md:text-7xl">
          {companies[entry.team.id] ?? entry.team.name}
        </h2>
        <p className="mt-2 text-xl opacity-80">{entry.team.name}</p>
        <Breakdown entry={entry} className="mt-6 text-base" />
      </div>
      <p className="font-mono text-8xl leading-none tabular-nums">
        {entry.score}
      </p>
    </section>
  )
}

function Row({ entry, companies }: EntryProps) {
  return (
    <li
      className={cn(
        "flex flex-wrap items-center gap-x-5 gap-y-3 rounded-2xl border bg-card p-4",
        entry.rank === null && "opacity-60"
      )}
    >
      <span className="w-10 text-center font-serif text-4xl tabular-nums">
        {entry.rank ?? "–"}
      </span>
      <Mascot mascot={entry.team.mascot} className="size-14" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-xl font-medium">
          {companies[entry.team.id] ?? entry.team.name}
        </p>
        <p className="truncate text-sm text-muted-foreground">
          {entry.team.name}
        </p>
      </div>
      <Breakdown entry={entry} />
      <p className="w-24 text-right font-mono text-3xl tabular-nums">
        {entry.score}
      </p>
    </li>
  )
}

export function ResultsView({ className }: { className?: string }) {
  const { champion, rest, companies, formula } = useChampionResults()

  return (
    <div
      className={cn("flex min-h-dvh flex-col gap-10 p-8 md:p-12", className)}
    >
      <header className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-serif text-5xl font-normal tracking-[-0.025em] md:text-6xl">
          And the champion is…
        </h1>
        <p className="text-muted-foreground">{formula}</p>
      </header>
      {!champion ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
          <Sparkles className="size-10 text-muted-foreground" />
          <p className="font-serif text-3xl">
            Results appear here after the reveal.
          </p>
        </div>
      ) : (
        <>
          <Champion entry={champion} companies={companies} />
          <ol className="flex flex-col gap-3">
            {rest.map((entry) => (
              <Row key={entry.team.id} entry={entry} companies={companies} />
            ))}
          </ol>
        </>
      )}
    </div>
  )
}
