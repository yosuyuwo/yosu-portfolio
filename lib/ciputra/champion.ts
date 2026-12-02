export const JUDGE_VOTE_WEIGHT = 5

export const RATING_MIN = 1
export const RATING_MAX = 5

export const PEER_ASPECTS = [
  {
    id: "moodboard",
    label: "Proposition",
    hint: "Is the value clear, specific and true: who it's for, what they get, and why this one over the others?",
  },
  {
    id: "idea",
    label: "Design fit",
    hint: "Do the colours, type, photos and words match that value? Luxury looks calm and costly, not playful.",
  },
  {
    id: "pitch",
    label: "Pitch",
    hint: "Did they say the value in one sentence, then point to where the page shows it?",
  },
] as const

export const PROMPT_ASPECTS = [
  {
    id: "efficiency",
    label: "Efficiency",
    hint: "Got to a usable page in a few clear prompts and edits.",
  },
  {
    id: "insight",
    label: "Brief",
    hint: "The brief named the value, the buyer, one goal, real facts, and a feel that follows the value.",
  },
  {
    id: "accuracy",
    label: "Fit",
    hint: "The page matches the brief and the real business, with nothing invented.",
  },
] as const

export const JUDGE_ASPECTS = [...PEER_ASPECTS, ...PROMPT_ASPECTS] as const

export type PeerAspect = (typeof PEER_ASPECTS)[number]["id"]
export type PromptAspect = (typeof PROMPT_ASPECTS)[number]["id"]

export type PeerRatings = Readonly<Record<PeerAspect, number>>
export type JudgeRatings = Readonly<Record<PeerAspect | PromptAspect, number>>

export const SCORED_PARTS = ["moodboard", "idea", "pitch", "prompt"] as const

export type ScoredPart = (typeof SCORED_PARTS)[number]

export const PART_LABELS: Record<ScoredPart, string> = {
  moodboard: "Proposition",
  idea: "Design fit",
  pitch: "Pitch",
  prompt: "Prompt",
}

// the value and how faithfully the design follows it carry the score; pitch and brief only back them up
export const RANK_POINTS: Record<ScoredPart, readonly number[]> = {
  moodboard: [40, 28, 12],
  idea: [40, 28, 12],
  pitch: [10, 7, 3],
  prompt: [10, 7, 3],
}

type AspectCopy<Id> = { id: Id; label: string; hint: string }

export type ChampionCopy = {
  partLabels: Record<ScoredPart, string>
  partHints: Record<ScoredPart, string>
  rankPoints: Record<ScoredPart, readonly number[]>
  peerAspects: readonly AspectCopy<PeerAspect>[]
  promptAspects: readonly AspectCopy<PromptAspect>[]
}

// the stored moodboard/idea/pitch columns hold proposition, design fit and pitch
export const CHAMPION_COPY: ChampionCopy = {
  partLabels: PART_LABELS,
  partHints: {
    moodboard:
      "A value proposition that's specific and true: who it's for, what they get, why you.",
    idea: "The look follows the value. A luxury product never looks playful, a playful one never looks stiff.",
    pitch: "The value in one sentence, then where the page shows it.",
    prompt:
      "Judges only: how complete your brief was, and how few edits the page needed.",
  },
  rankPoints: RANK_POINTS,
  peerAspects: PEER_ASPECTS,
  promptAspects: PROMPT_ASPECTS,
}

export function rankPoints(
  part: ScoredPart,
  rank: number | null,
  points: Record<ScoredPart, readonly number[]> = RANK_POINTS
): number {
  if (rank === null) return 0
  return points[part][rank - 1] ?? 0
}

export function resultsFormula(copy: ChampionCopy): string {
  return `${SCORED_PARTS.map(
    (part) => `${copy.partLabels[part]} ${copy.rankPoints[part].join("/")}`
  ).join(" · ")} · plus quiz points`
}
