export const JUDGE_VOTE_WEIGHT = 5

export const RATING_MIN = 1
export const RATING_MAX = 5

export const PEER_ASPECTS = [
  {
    id: "moodboard",
    label: "Structure",
    hint: "Do the sections answer a visitor's questions in order, with one clear main button?",
  },
  {
    id: "idea",
    label: "Page",
    hint: "Does it look finished on a phone, with real text and nothing made up?",
  },
  {
    id: "pitch",
    label: "Why",
    hint: "Did they explain why each section and the button sit where they do?",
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
    hint: "The brief gave the business, buyer, one goal, real facts and a feel.",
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
  moodboard: "Structure",
  idea: "Page",
  pitch: "Why",
  prompt: "Prompt",
}

// structure first: it's the lesson, and a plain page with the right order beats a pretty one without
export const RANK_POINTS: Record<ScoredPart, readonly number[]> = {
  moodboard: [40, 28, 12],
  idea: [30, 21, 9],
  pitch: [20, 14, 6],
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

// the stored idea/moodboard/pitch columns hold page, structure and why
export const CHAMPION_COPY: ChampionCopy = {
  partLabels: PART_LABELS,
  partHints: {
    moodboard:
      "Sections in the order a visitor asks, and one main button that's repeated at the end.",
    idea: "The page looks finished on a phone and a visitor knows what to do.",
    pitch: 'Every choice comes with a reason, not just "it looks nice".',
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
