import {
  JUDGE_VOTE_WEIGHT,
  PROMPT_ASPECTS,
  RANK_POINTS,
  rankPoints,
  SCORED_PARTS,
  type JudgeRatings,
  type PeerAspect,
  type PeerRatings,
  type ScoredPart,
} from "./champion"

export type ResultTeam = {
  id: string
  name: string
  mascot: string | null
}

export type PeerVote = PeerRatings & { teamId: string }
export type JudgeScore = JudgeRatings & { teamId: string; judgeId: string }

type PartAverages = Readonly<Record<ScoredPart, number | null>>

export type ChampionEntry = PartAverages & {
  team: ResultTeam
  points: Readonly<Record<ScoredPart, number>>
  quiz: number
  peerVotes: number
  judgeVotes: number
  score: number
  rank: number | null
}

function round2(value: number): number {
  return Math.round(value * 100) / 100
}

function sum(values: readonly number[]): number {
  return values.reduce((total, value) => total + value, 0)
}

export function weightedAverage(
  peer: readonly number[],
  judge: readonly number[]
): number | null {
  const weight = peer.length + judge.length * JUDGE_VOTE_WEIGHT
  if (weight === 0) return null
  return round2((sum(peer) + sum(judge) * JUDGE_VOTE_WEIGHT) / weight)
}

export function promptAverage(scores: readonly JudgeRatings[]): number | null {
  if (scores.length === 0) return null
  const perJudge = scores.map(
    (score) =>
      sum(PROMPT_ASPECTS.map((aspect) => score[aspect.id])) /
      PROMPT_ASPECTS.length
  )
  return round2(sum(perJudge) / perJudge.length)
}

type Scored = {
  team: ResultTeam
  averages: PartAverages
  peerVotes: number
  judgeVotes: number
}

function scoreTeam(
  team: ResultTeam,
  votes: readonly PeerVote[],
  judges: readonly JudgeScore[]
): Scored {
  const peer = votes.filter((vote) => vote.teamId === team.id)
  const judged = judges.filter((score) => score.teamId === team.id)
  const aspect = (id: PeerAspect) =>
    weightedAverage(
      peer.map((vote) => vote[id]),
      judged.map((score) => score[id])
    )
  return {
    team,
    averages: {
      moodboard: aspect("moodboard"),
      idea: aspect("idea"),
      pitch: aspect("pitch"),
      prompt: promptAverage(judged),
    },
    peerVotes: peer.length,
    judgeVotes: judged.length,
  }
}

export function sharedRank(
  value: number | null,
  values: readonly (number | null)[]
): number | null {
  if (value === null) return null
  return values.filter((other) => other !== null && other > value).length + 1
}

function partPoints(
  scored: Scored,
  all: readonly Scored[],
  points: Record<ScoredPart, readonly number[]>
): Record<ScoredPart, number> {
  return Object.fromEntries(
    SCORED_PARTS.map((part) => {
      const rank = sharedRank(
        scored.averages[part],
        all.map((other) => other.averages[part])
      )
      return [part, rankPoints(part, rank, points)]
    })
  ) as Record<ScoredPart, number>
}

function compareEntries(a: ChampionEntry, b: ChampionEntry): number {
  if (a.score !== b.score) return b.score - a.score
  return a.team.name.localeCompare(b.team.name)
}

function hasAnyScore(entry: ChampionEntry): boolean {
  return entry.peerVotes > 0 || entry.judgeVotes > 0 || entry.quiz > 0
}

export function rankChampion(
  teams: readonly ResultTeam[],
  votes: readonly PeerVote[],
  judges: readonly JudgeScore[],
  quizTotals: Readonly<Record<string, number>> = {},
  points: Record<ScoredPart, readonly number[]> = RANK_POINTS
): ChampionEntry[] {
  const scored = teams.map((team) => scoreTeam(team, votes, judges))
  const entries = scored.map((item): ChampionEntry => {
    const partScores = partPoints(item, scored, points)
    const quiz = quizTotals[item.team.id] ?? 0
    const total = SCORED_PARTS.reduce(
      (sum, part) => sum + partScores[part],
      quiz
    )
    return {
      team: item.team,
      ...item.averages,
      points: partScores,
      quiz,
      peerVotes: item.peerVotes,
      judgeVotes: item.judgeVotes,
      score: total,
      rank: null,
    }
  })
  const ranked = entries.filter(hasAnyScore)
  return [...entries].sort(compareEntries).map((entry) => {
    if (!hasAnyScore(entry)) return entry
    return {
      ...entry,
      rank: sharedRank(
        entry.score,
        ranked.map((other) => other.score)
      ),
    }
  })
}
