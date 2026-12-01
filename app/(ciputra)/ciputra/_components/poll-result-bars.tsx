import NumberFlow from "@number-flow/react"

import type { PollCounts, PollOptionSummary } from "@/lib/ciputra/deck"

import { ShareFill } from "./share-fill"

import { optionColor, pollTotal, pollShare } from "../_lib/poll-tones"

type Props = {
  options: readonly PollOptionSummary[]
  counts: PollCounts
}

const ROW = "flex items-baseline justify-between gap-3 px-3 py-2.5 text-sm"

function ResultRow({
  label,
  share,
  votes,
}: {
  label: string
  share: number
  votes: number
}) {
  return (
    <>
      <span className="font-semibold">{label}</span>
      <span className="text-muted-foreground tabular-nums">
        <NumberFlow value={votes} /> ·{" "}
        <span className="font-semibold text-foreground">
          <NumberFlow value={share} suffix="%" />
        </span>
      </span>
    </>
  )
}

export function PollResultBars({ options, counts }: Props) {
  const total = pollTotal(options, counts)
  return (
    <figure className="flex flex-col gap-1.5" aria-label="Poll results">
      {options.map((option, index) => {
        const share = pollShare(options, counts, option.id)
        const row = (
          <ResultRow
            label={option.label}
            share={share}
            votes={counts[option.id] ?? 0}
          />
        )
        return (
          <div
            key={option.id}
            className="relative overflow-hidden rounded-md bg-foreground/6"
          >
            <div className={ROW}>{row}</div>
            <ShareFill
              share={share}
              color={optionColor(index, options.length)}
              className={ROW}
            >
              {row}
            </ShareFill>
          </div>
        )
      })}
      <figcaption className="pt-1 text-xs text-muted-foreground">
        <NumberFlow value={total} /> {total === 1 ? "vote" : "votes"}
      </figcaption>
    </figure>
  )
}
