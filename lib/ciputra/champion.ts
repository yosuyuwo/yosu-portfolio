import type { CiputraSite } from "./host"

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

type AspectCopy<Id> = { id: Id; label: string; hint: string }

export type ChampionCopy = {
  partLabels: Record<ScoredPart, string>
  partHints: Record<ScoredPart, string>
  rankPoints: Record<ScoredPart, readonly number[]>
  peerAspects: readonly AspectCopy<PeerAspect>[]
  promptAspects: readonly AspectCopy<PromptAspect>[]
}

// the uc site reuses the idea/moodboard/pitch columns for prototype, theme & feel, and why
const CHAMPION_COPY: Record<CiputraSite, ChampionCopy> = {
  ciputra: {
    partLabels: PART_LABELS,
    partHints: {
      moodboard:
        "A clear buyer, a real gap, and a reason to pick you over competitors.",
      idea: "A sharp name and offer that's easy to remember.",
      pitch: "Clear, confident, convincing.",
      prompt:
        "Judges only: efficiency, info gained and accuracy, from your best prompt and chat links.",
    },
    rankPoints: RANK_POINTS,
    peerAspects: PEER_ASPECTS,
    promptAspects: PROMPT_ASPECTS,
  },
  uc: {
    partLabels: {
      moodboard: "Theme & feel",
      idea: "Prototype",
      pitch: "Why",
      prompt: "Prompt",
    },
    partHints: {
      moodboard:
        "The theme and feel suit the business and the people it's for.",
      idea: "The prototype looks finished and a visitor knows what to do.",
      pitch: 'Every choice comes with a reason, not just "it looks nice".',
      prompt:
        "Judges only: how much of the position, what buyers get and the feel your build prompt carried.",
    },
    rankPoints: {
      moodboard: [40, 28, 12],
      idea: [30, 21, 9],
      pitch: [20, 14, 6],
      prompt: [10, 7, 3],
    },
    peerAspects: [
      {
        id: "moodboard",
        label: "Theme & feel",
        hint: "Do the colours, type and mood suit this business and its buyers?",
      },
      {
        id: "idea",
        label: "Prototype",
        hint: "Does the page look finished, and is it clear what a visitor should do?",
      },
      {
        id: "pitch",
        label: "Why",
        hint: "Did they explain why they chose this theme, feel and layout?",
      },
    ],
    promptAspects: [
      {
        id: "efficiency",
        label: "Efficiency",
        hint: "Got to a usable prototype in a few clear prompts.",
      },
      {
        id: "insight",
        label: "Brief",
        hint: "The build prompt carried the position, persona, real page text and feel.",
      },
      {
        id: "accuracy",
        label: "Fit",
        hint: "The page matches the brief and the real business.",
      },
    ],
  },
}

export function championCopy(site: CiputraSite): ChampionCopy {
  return CHAMPION_COPY[site]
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
