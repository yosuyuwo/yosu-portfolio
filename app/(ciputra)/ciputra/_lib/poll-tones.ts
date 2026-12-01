import type {
  PollChoice,
  PollCounts,
  PollOptionSummary,
} from "@/lib/ciputra/deck"

const PAIR_COLORS = ["var(--brand)", "var(--hire)"] as const

// two-way polls keep the brand/hire pairing; longer polls stay one colour so the leader reads by length, not hue
export function optionColor(index: number, total: number): string {
  if (total === 2) return PAIR_COLORS[index] ?? PAIR_COLORS[0]
  return "var(--brand)"
}

export function pollTotal(
  options: readonly PollOptionSummary[],
  counts: PollCounts
): number {
  return options.reduce((sum, option) => sum + (counts[option.id] ?? 0), 0)
}

export function pollShare(
  options: readonly PollOptionSummary[],
  counts: PollCounts,
  choice: PollChoice
): number {
  const total = pollTotal(options, counts)
  return total === 0 ? 0 : Math.round(((counts[choice] ?? 0) / total) * 100)
}

export function pollLeader(
  options: readonly PollOptionSummary[],
  counts: PollCounts | null | undefined
): PollChoice | null {
  if (!counts) return null
  const ranked = options
    .map((option) => ({ id: option.id, votes: counts[option.id] ?? 0 }))
    .sort((left, right) => right.votes - left.votes)
  const [first, second] = ranked
  if (!first || first.votes === 0) return null
  if (second && second.votes === first.votes) return null
  return first.id
}
