import type { SessionState } from "./session"

export const ACCENTS = ["blue", "violet", "amber", "rose"] as const

export type Accent = (typeof ACCENTS)[number]

export type SlideImage = {
  src: string
  width: number
  height: number
  alt: string
}

export type FrameworkItem = {
  label: string
  text: string
  example?: string
  accent?: Accent
  image?: SlideImage
}

export type ChartBar = {
  label: string
  value: number
  isHighlight?: boolean
}

export type CompanyLogo = {
  name: string
  role: string
  period?: string
  logo?: { light: string; dark: string; width: number; height: number }
}

export type MetaItem = {
  title: string
  detail: string
}

export type WeightItem = {
  label: string
  value: number
}

export type PrizeItem = {
  label: string
  fineprint?: string
}

export type MapItem = {
  label: string
  tone: SlideTone
  text?: string
}

export type ChatMark = {
  label: string
  accent: Accent
}

export type ChatPart = {
  text: string
  mark?: ChatMark
}

export type ChatTable = {
  columns: readonly string[]
  rows: readonly (readonly string[])[]
}

export type ChatSkill = {
  name: string
  holds: readonly ChatMark[]
}

export type ChatMessage = {
  id: string
  from: "user" | "ai"
  parts: readonly ChatPart[]
  skill?: ChatSkill
  table?: ChatTable
}

export type ChatFrame = {
  label: string
  note?: string
  messages: readonly ChatMessage[]
}

export type ChatBlock = { kind: "chat"; frames: readonly ChatFrame[] }

export type AppTarget = "new" | "list" | "chat" | "input"

export type AppCallout = { target: AppTarget; label: string; note: string }

export type AppBlock = {
  kind: "app"
  chats: readonly string[]
  messages: readonly { from: "user" | "ai"; text: string }[]
  callouts: readonly AppCallout[]
}

export type ContextStep = { count: number; note: string; isBuried?: boolean }

export type ContextBlock = {
  kind: "context"
  messages: readonly { from: "user" | "ai"; text: string; isKey?: boolean }[]
  steps: readonly ContextStep[]
}

export type PageRegion = "navbar" | "main" | "footer"

export type PageBand = {
  label: string
  region: PageRegion
  detail?: string
  weight?: number
  fill?: Accent | "ink"
  isFoldEnd?: boolean
}

export type ExampleBlock = {
  kind: "example"
  src: string
  width: number
  height: number
  alt: string
  credit: string
  href?: string
  label?: string
  isFaded?: boolean
}

export type ChromeRegion = "navbar" | "footer"

export type RegionItem = {
  label: string
  region: ChromeRegion
  accent?: Accent
  text: string
  points: readonly string[]
}

export type RegionsBlock = { kind: "regions"; items: readonly RegionItem[] }

export type MockSection = {
  title: string
  text?: string
  cards?: readonly string[]
  tiles?: number
  button?: string
}

export type MockPage = {
  brand: string
  nav: readonly string[]
  hero: { title: string; text: string; button?: string }
  sections: readonly MockSection[]
  footer: string
}

export type MockBlock = { kind: "mock"; page: MockPage }

export function frameworkColumns(count: number): number {
  if (count >= 5) return 3
  if (count === 4) return 2
  return Math.max(count, 1)
}

export function chatFrameIndex(block: ChatBlock, revealed: number): number {
  return Math.min(Math.max(revealed, 1), block.frames.length) - 1
}

export type SlideBlock =
  | { kind: "lead"; text: string }
  | { kind: "text"; text: string }
  | { kind: "bullets"; items: readonly string[] }
  | { kind: "framework"; items: readonly FrameworkItem[]; isRows?: boolean }
  | { kind: "callout"; text: string }
  | { kind: "chart"; title: string; bars: readonly ChartBar[]; source: string }
  | { kind: "logos"; items: readonly CompanyLogo[] }
  | { kind: "meta"; items: readonly MetaItem[] }
  | {
      kind: "portrait"
      src: string
      width: number
      height: number
      alt: string
    }
  | { kind: "stat"; value: number; unit: string; label: string }
  | { kind: "figure"; name: string; label: string }
  | { kind: "weights"; items: readonly WeightItem[]; unit?: string }
  | { kind: "map"; items: readonly MapItem[]; active?: number }
  | { kind: "prizes"; items: readonly PrizeItem[] }
  | { kind: "page"; bands: readonly PageBand[]; isFeatured?: boolean }
  | ExampleBlock
  | RegionsBlock
  | MockBlock
  | ChatBlock
  | AppBlock
  | ContextBlock

export type PollOption = {
  prompt: string
  output: string
}

export type PollChoice = string

export type ComparePoll = {
  kind: "compare"
  question: string
  task: string
  a: PollOption
  b: PollOption
}

export const OPTION_MARKS = [
  "claude",
  "chatgpt",
  "gemini",
  "other",
  "none",
] as const

export type OptionMark = (typeof OPTION_MARKS)[number]

export type ChoiceOption = {
  id: string
  label: string
  hint?: string
  mark?: OptionMark
  products?: readonly string[]
}

export type ChoicePoll = {
  kind: "choice"
  question: string
  options: readonly ChoiceOption[]
}

export type LevelOption = {
  id: string
  label: string
  text: string
  example: string
}

export type LevelsPoll = {
  kind: "levels"
  isStepped?: boolean
  question: string
  options: readonly LevelOption[]
}

export type QuizOption = ChoiceOption & { reason?: string }

export type QuizQuestion = {
  id: string
  question: string
  options: readonly QuizOption[]
  answer: string | null
}

export type QuizPoll = {
  kind: "quiz"
  question: string
  questions: readonly QuizQuestion[]
}

export type SlidePoll = ComparePoll | ChoicePoll | LevelsPoll | QuizPoll

export type PollCounts = Readonly<Record<PollChoice, number>>

export type PollOptionSummary = { id: PollChoice; label: string }

const COMPARE_OPTIONS: readonly PollOptionSummary[] = [
  { id: "a", label: "A" },
  { id: "b", label: "B" },
]

export function pollOptions(poll: SlidePoll): readonly PollOptionSummary[] {
  if (poll.kind === "compare") return COMPARE_OPTIONS
  if (poll.kind === "quiz") return []
  return poll.options.map(({ id, label }) => ({ id, label }))
}

function isSteppedLevels(poll: SlidePoll | null | undefined): boolean {
  return poll?.kind === "levels" && poll.isStepped === true
}

export function canPickOption(
  poll: SlidePoll,
  choice: PollChoice,
  revealed: number
): boolean {
  const options = pollOptions(poll)
  const pickable = isSteppedLevels(poll) ? options.slice(0, revealed) : options
  return pickable.some((option) => option.id === choice)
}

export const SLIDE_TONES = [
  "paper",
  "ink",
  "brand",
  "hire",
  ...ACCENTS,
] as const

export type SlideTone = (typeof SLIDE_TONES)[number]

export function toSlideTone(
  value: string | null | undefined,
  fallback: SlideTone
): SlideTone {
  return SLIDE_TONES.find((tone) => tone === value) ?? fallback
}

export type Slide = {
  id: string
  title: string
  isTitleHidden?: boolean
  tone?: SlideTone
  accent?: Accent
  blocks: readonly SlideBlock[]
  poll?: SlidePoll
  notes: string
}

export type StudentSlide =
  | {
      status: "open"
      id: string
      title: string
      isTitleHidden: boolean
      tone: SlideTone
      accent: Accent | null
      blocks: readonly SlideBlock[]
      poll: SlidePoll | null
      steps: number
      revealed: number
    }
  | { status: "locked"; id: string }

export type DeckState = Pick<
  SessionState,
  "phase" | "maxSlideReached" | "slideIndex" | "slideStep"
>

export function isSlideOpen(
  index: number,
  state: Pick<DeckState, "phase" | "maxSlideReached">
): boolean {
  if (state.phase !== "slides") return true
  return index <= state.maxSlideReached
}

type Stepped = Pick<Slide, "poll" | "blocks">

export function slideStepCount(slide: Stepped): number {
  const levels =
    slide.poll?.kind === "levels" && isSteppedLevels(slide.poll)
      ? slide.poll.options.length
      : 1
  return Math.max(levels, ...slide.blocks.map(blockSteps))
}

function blockSteps(block: SlideBlock): number {
  if (block.kind === "chat") return block.frames.length
  if (block.kind === "app") return block.callouts.length
  if (block.kind === "context") return block.steps.length
  return 1
}

// how many of a stepped block's steps are showing, never fewer than one
export function shownSteps(block: SlideBlock, revealed: number): number {
  return Math.min(Math.max(revealed, 1), blockSteps(block))
}

export function revealedSteps(
  slide: Stepped,
  index: number,
  state: DeckState
): number {
  const steps = slideStepCount(slide)
  if (state.phase !== "slides" || index !== state.slideIndex) return steps
  return Math.min(Math.max(state.slideStep, 0) + 1, steps)
}

export type SteppedBlock = ChatBlock | AppBlock | ContextBlock

export function isSteppedBlock(block: SlideBlock): block is SteppedBlock {
  return (
    block.kind === "chat" || block.kind === "app" || block.kind === "context"
  )
}

export function steppedNote(
  block: SteppedBlock,
  revealed: number
): string | null {
  const shown = shownSteps(block, revealed)
  if (block.kind === "chat") return block.frames[shown - 1]?.note ?? null
  if (block.kind === "app") return block.callouts[shown - 1]?.note ?? null
  return block.steps[shown - 1]?.note ?? null
}

function revealBlocks(
  blocks: readonly SlideBlock[],
  revealed: number
): readonly SlideBlock[] {
  return blocks.map((block) => {
    const shown = shownSteps(block, revealed)
    if (block.kind === "chat")
      return { ...block, frames: block.frames.slice(0, shown) }
    if (block.kind === "app")
      return { ...block, callouts: block.callouts.slice(0, shown) }
    if (block.kind === "context")
      return { ...block, steps: block.steps.slice(0, shown) }
    return block
  })
}

function revealPoll(
  poll: SlidePoll | undefined,
  revealed: number
): SlidePoll | null {
  if (!poll) return null
  if (poll.kind === "quiz") {
    return {
      ...poll,
      questions: poll.questions.map((question) => ({
        ...question,
        options: question.options.map(({ id, label }) => ({ id, label })),
        answer: null,
      })),
    }
  }
  if (poll.kind !== "levels" || !poll.isStepped) return poll
  return { ...poll, options: poll.options.slice(0, revealed) }
}

export function toStudentDeck(
  slides: readonly Slide[],
  state: DeckState
): StudentSlide[] {
  return slides.map((slide, index) => {
    if (!isSlideOpen(index, state)) return { status: "locked", id: slide.id }
    const revealed = revealedSteps(slide, index, state)
    return {
      status: "open",
      id: slide.id,
      title: slide.title,
      isTitleHidden: slide.isTitleHidden ?? false,
      tone: slide.tone ?? "paper",
      accent: slide.accent ?? null,
      blocks: revealBlocks(slide.blocks, revealed),
      poll: revealPoll(slide.poll, revealed),
      steps: slideStepCount(slide),
      revealed,
    }
  })
}

export function clampSlideIndex(index: number, slideCount: number): number {
  if (slideCount <= 0) return 0
  return Math.min(Math.max(Math.trunc(index), 0), slideCount - 1)
}

export function moveToSlide(
  state: Pick<SessionState, "maxSlideReached">,
  index: number,
  slideCount: number
): { slideIndex: number; maxSlideReached: number } {
  const slideIndex = clampSlideIndex(index, slideCount)
  return {
    slideIndex,
    maxSlideReached: Math.max(state.maxSlideReached, slideIndex),
  }
}

export type DeckPosition = { slideIndex: number; slideStep: number }

export type SlideProgress = DeckPosition & { maxSlideReached: number }

type LiveProgress = Pick<
  SessionState,
  "phase" | "screen" | "slideIndex" | "slideStep" | "maxSlideReached"
>

/** Applies a presenter's slide move the way `presenter.setSlide` stores it. */
export function withSlideProgress<State extends LiveProgress>(
  state: State,
  progress: SlideProgress
): State {
  return {
    ...state,
    phase: "slides",
    screen: "slide",
    slideIndex: progress.slideIndex,
    slideStep: progress.slideStep,
    maxSlideReached: Math.max(state.maxSlideReached, progress.maxSlideReached),
  }
}

export function stepDeck(
  slides: readonly Stepped[],
  position: DeckPosition,
  direction: 1 | -1
): DeckPosition {
  const { slideIndex, slideStep } = position
  const current = slides[slideIndex]
  if (!current) return position
  if (direction === 1) {
    if (slideStep < slideStepCount(current) - 1)
      return { slideIndex, slideStep: slideStep + 1 }
    if (slideIndex >= slides.length - 1) return position
    return { slideIndex: slideIndex + 1, slideStep: 0 }
  }
  if (slideStep > 0) return { slideIndex, slideStep: slideStep - 1 }
  if (slideIndex <= 0) return position
  const previous = slides[slideIndex - 1]
  return { slideIndex: slideIndex - 1, slideStep: slideStepCount(previous) - 1 }
}

export function clampSlideStep(
  slide: Stepped | undefined,
  step: number
): number {
  if (!slide) return 0
  return Math.min(Math.max(Math.trunc(step), 0), slideStepCount(slide) - 1)
}

export type SlideLayout =
  | "poll"
  | "agenda"
  | "showcase"
  | "cover"
  | "section"
  | "profile"
  | "weights"
  | "page"
  | "anatomy"
  | "regions"
  | "example"
  | "contrast"
  | "stat"
  | "grid"
  | "split"
  | "statement"
  | "chat"

type LayoutInput = Pick<Slide, "blocks"> & { poll?: SlidePoll | null }

export function slideLayout(slide: LayoutInput): SlideLayout {
  if (slide.poll) return "poll"
  const kinds = new Set(slide.blocks.map((block) => block.kind))
  if (kinds.has("chat") || kinds.has("app") || kinds.has("context"))
    return "chat"
  if (kinds.has("meta")) return "cover"
  if (kinds.has("map") && !kinds.has("figure")) return "agenda"
  if (kinds.has("figure") && (kinds.has("bullets") || kinds.has("framework")))
    return "showcase"
  if (kinds.has("map") || kinds.has("figure")) return "section"
  if (kinds.has("portrait")) return "profile"
  if (kinds.has("weights")) return "weights"
  if (kinds.has("regions")) return "regions"
  if (slide.blocks.filter((block) => block.kind === "example").length > 1)
    return "contrast"
  if (kinds.has("example")) return "example"
  if (slide.blocks.some((block) => block.kind === "page" && block.isFeatured))
    return "anatomy"
  if (kinds.has("page")) return "page"
  if (kinds.has("stat")) return "stat"
  if (kinds.has("framework") || kinds.has("chart") || kinds.has("logos"))
    return "grid"
  if (kinds.has("bullets")) return "split"
  return "statement"
}

export function findQuizQuestion(
  poll: QuizPoll,
  questionId: string | undefined
): QuizQuestion | null {
  return poll.questions.find((question) => question.id === questionId) ?? null
}

export function canPickQuizOption(
  poll: QuizPoll,
  questionId: string | undefined,
  choice: string
): boolean {
  const question = findQuizQuestion(poll, questionId)
  return Boolean(question?.options.some((option) => option.id === choice))
}
