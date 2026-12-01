export const JUDGE_VOTE_WEIGHT = 5

export const RATING_MIN = 1
export const RATING_MAX = 5

export const PEER_ASPECTS = [
  {
    id: "idea",
    label: "Idea",
    hint: "Is the brand name and offer sharp and easy to remember?",
  },
  {
    id: "moodboard",
    label: "Positioning",
    hint: "A clear buyer, a real gap, and a reason to pick it over competitors?",
  },
  {
    id: "pitch",
    label: "Pitch",
    hint: "Was it clear, confident and convincing?",
  },
] as const

export const PROMPT_ASPECTS = [
  {
    id: "efficiency",
    label: "Efficiency",
    hint: "Got there in a few clear prompts, without wasted turns.",
  },
  {
    id: "insight",
    label: "Info gained",
    hint: "How much useful, specific information the chats pulled out.",
  },
  {
    id: "accuracy",
    label: "Accuracy",
    hint: "The answers were checked and fit the real business.",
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
  moodboard: "Positioning",
  idea: "Idea",
  pitch: "Pitch",
  prompt: "Prompt",
}

// ordered by what matters most for a real business: positioning, then the idea, then how it's pitched
export const RANK_POINTS: Record<ScoredPart, readonly number[]> = {
  moodboard: [50, 35, 15],
  idea: [40, 28, 12],
  pitch: [30, 21, 9],
  prompt: [20, 14, 6],
}

export function rankPoints(part: ScoredPart, rank: number | null): number {
  if (rank === null) return 0
  return RANK_POINTS[part][rank - 1] ?? 0
}
