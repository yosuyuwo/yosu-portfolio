"use client"

import { SCORED_PARTS } from "@/lib/ciputra/champion"
import type { ChampionEntry } from "@/lib/ciputra/results"
import { cn } from "@/lib/utils"

import { Mascot } from "../../../../_components/mascot"
import { StageFrame, STAGE_DISPLAY } from "../../../../_components/stage-frame"
import { useChampionResults } from "../../../../_hooks/use-champion-results"
import { useChampionCopy } from "../../../../_hooks/use-champion-copy"

type EntryProps = {
  entry: ChampionEntry
  name: string
}

function Breakdown({ entry }: { entry: ChampionEntry }) {
  const { partLabels } = useChampionCopy()
  const parts = [
    ...SCORED_PARTS.map((part) => ({
      label: partLabels[part],
      value: entry.points[part],
    })),
    { label: "Quiz", value: entry.quiz },
  ]
  return (
    <dl className="flex gap-[1.6cqw]">
      {parts.map((part) => (
        <div key={part.label}>
          <dt className="text-[0.8cqw] opacity-70">{part.label}</dt>
          <dd className="font-mono text-[1.2cqw] tabular-nums">{part.value}</dd>
        </div>
      ))}
    </dl>
  )
}

function Champion({ entry, name }: EntryProps) {
  return (
    <section className="flex items-center gap-[3cqw] squircle-xl bg-primary px-[3cqw] py-[2.4cqw] text-primary-foreground">
      <Mascot mascot={entry.team.mascot} className="size-[10cqw] shrink-0" />
      <div className="flex min-w-0 flex-1 flex-col gap-[1cqw]">
        <h2 className={cn(STAGE_DISPLAY, "text-[5.4cqw] leading-[0.92]")}>
          {name}
        </h2>
        <p className="text-[1.4cqw] opacity-75">{entry.team.name}</p>
        <Breakdown entry={entry} />
      </div>
      <p className="font-mono text-[8cqw] leading-none font-semibold tracking-[-0.06em] tabular-nums">
        {entry.score}
      </p>
    </section>
  )
}

function Row({ entry, name }: EntryProps) {
  return (
    <li
      className={cn(
        "flex items-center gap-[1.6cqw] border-t border-foreground/15 pt-[1cqw]",
        entry.rank === null && "opacity-60"
      )}
    >
      <span className="w-[3cqw] font-mono text-[2.2cqw] font-semibold tabular-nums">
        {entry.rank ?? "–"}
      </span>
      <Mascot mascot={entry.team.mascot} className="size-[3.4cqw]" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-[1.6cqw] font-semibold tracking-[-0.03em]">
          {name}
        </p>
        <p className="truncate text-[1cqw] text-muted-foreground">
          {entry.team.name}
        </p>
      </div>
      <Breakdown entry={entry} />
      <p className="w-[8cqw] text-right font-mono text-[2.4cqw] font-semibold tabular-nums">
        {entry.score}
      </p>
    </li>
  )
}

export function ResultsScreen() {
  const { champion, rest, companies, formula } = useChampionResults()
  const nameOf = (entry: ChampionEntry) =>
    companies[entry.team.id] ?? entry.team.name

  if (!champion) {
    return (
      <StageFrame tone="ink" meta="Results">
        <h1
          className={cn(
            STAGE_DISPLAY,
            "mt-auto max-w-[70cqw] text-[8cqw] leading-[0.9]"
          )}
        >
          And the champion is…
        </h1>
      </StageFrame>
    )
  }

  return (
    <StageFrame tone="ink" meta="Results">
      <div className="flex min-h-0 flex-1 flex-col gap-[2cqw]">
        <div className="flex items-end justify-between gap-[2cqw]">
          <h1 className={cn(STAGE_DISPLAY, "text-[3.4cqw] leading-none")}>
            And the champion is…
          </h1>
          <p className="text-[1cqw] text-muted-foreground">{formula}</p>
        </div>
        <Champion entry={champion} name={nameOf(champion)} />
        <ol className="flex min-h-0 flex-col gap-[1cqw] overflow-hidden">
          {rest.map((entry) => (
            <Row key={entry.team.id} entry={entry} name={nameOf(entry)} />
          ))}
        </ol>
      </div>
    </StageFrame>
  )
}
