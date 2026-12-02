import assert from "node:assert/strict"
import { test } from "node:test"

import {
  clampSlideIndex,
  moveToSlide,
  canPickOption,
  canPickQuizOption,
  pollOptions,
  revealedSteps,
  chatFrameIndex,
  slideStepCount,
  stepDeck,
  slideLayout,
  frameworkColumns,
  toStudentDeck,
  steppedNote,
  withSlideProgress,
  type ChatFrame,
  type SteppedBlock,
  type LevelsPoll,
  type QuizPoll,
  type Slide,
} from "./deck"

const slide = (id: string): Slide => ({
  id,
  title: `Title ${id}`,
  blocks: [{ kind: "text", text: `Answer for ${id}` }],
  notes: `Secret notes for ${id}`,
})

const DECK = [slide("intro"), slide("poll"), slide("answer"), slide("free")]

test("a late joiner sees every slide up to the live one", () => {
  const deck = toStudentDeck(DECK, {
    phase: "slides",
    maxSlideReached: 2,
    slideIndex: 2,
    slideStep: 0,
  })

  assert.deepEqual(
    deck.map((s) => s.status),
    ["open", "open", "open", "locked"]
  )
})

test("going back to an earlier slide keeps visited slides open", () => {
  const deck = toStudentDeck(DECK, {
    phase: "slides",
    maxSlideReached: 2,
    slideIndex: 1,
    slideStep: 0,
  })

  assert.deepEqual(
    deck.map((s) => s.status),
    ["open", "open", "open", "locked"]
  )
  assert.deepEqual(Object.keys(deck[3]).sort(), ["id", "status"])
})

test("no slide can be read ahead of the presenter", () => {
  const deck = toStudentDeck(DECK, {
    phase: "slides",
    maxSlideReached: 0,
    slideIndex: 0,
    slideStep: 0,
  })

  assert.deepEqual(
    deck.map((s) => s.status),
    ["open", "locked", "locked", "locked"]
  )
})

test("the whole deck opens once the session leaves the slides phase", () => {
  const deck = toStudentDeck(DECK, {
    phase: "hackathon",
    maxSlideReached: 0,
    slideIndex: 0,
    slideStep: 0,
  })

  assert.ok(deck.every((s) => s.status === "open"))
})

test("speaker notes never reach the student deck", () => {
  const deck = toStudentDeck(DECK, {
    phase: "reveal",
    maxSlideReached: 3,
    slideIndex: 0,
    slideStep: 0,
  })

  assert.ok(!JSON.stringify(deck).includes("Secret notes"))
})

test("going back keeps the furthest slide reached", () => {
  assert.deepEqual(moveToSlide({ maxSlideReached: 3 }, 1, 5), {
    slideIndex: 1,
    maxSlideReached: 3,
  })
  assert.deepEqual(moveToSlide({ maxSlideReached: 1 }, 2, 5), {
    slideIndex: 2,
    maxSlideReached: 2,
  })
})

test("a slide move lands on the slide screen and keeps the furthest slide", () => {
  const state = {
    phase: "slides",
    screen: "timer",
    slideIndex: 4,
    slideStep: 1,
    maxSlideReached: 6,
    pitchingTeamId: null,
  } as const

  const moved = withSlideProgress(state, {
    slideIndex: 2,
    slideStep: 0,
    maxSlideReached: 2,
  })

  assert.deepEqual(moved, {
    phase: "slides",
    screen: "slide",
    slideIndex: 2,
    slideStep: 0,
    maxSlideReached: 6,
    pitchingTeamId: null,
  })
  assert.equal(state.slideIndex, 4)
})

test("a slide move past the furthest slide opens it", () => {
  const state = {
    phase: "slides",
    screen: "slide",
    slideIndex: 3,
    slideStep: 0,
    maxSlideReached: 3,
  } as const

  assert.equal(
    withSlideProgress(state, {
      slideIndex: 4,
      slideStep: 0,
      maxSlideReached: 4,
    }).maxSlideReached,
    4
  )
})

test("slide moves are clamped to the deck", () => {
  assert.equal(clampSlideIndex(-1, 4), 0)
  assert.equal(clampSlideIndex(9, 4), 3)
  assert.equal(clampSlideIndex(2.7, 4), 2)
  assert.equal(clampSlideIndex(3, 0), 0)
})

const POLL = {
  kind: "compare" as const,
  question: "Which?",
  task: "Task",
  a: { prompt: "a", output: "a" },
  b: { prompt: "b", output: "b" },
}

test("a slide with a poll uses the poll layout whatever its blocks are", () => {
  assert.equal(
    slideLayout({ blocks: [{ kind: "bullets", items: ["x"] }], poll: POLL }),
    "poll"
  )
})

test("framework slides use the grid layout and bullet slides the split layout", () => {
  const framework = { label: "Role", text: "Who", example: "You are" }
  assert.equal(
    slideLayout({
      blocks: [
        { kind: "bullets", items: ["x"] },
        { kind: "framework", items: [framework] },
      ],
    }),
    "grid"
  )
  assert.equal(
    slideLayout({ blocks: [{ kind: "bullets", items: ["x"] }] }),
    "split"
  )
})

test("chart and logo slides use the grid layout", () => {
  const chart = {
    kind: "chart" as const,
    title: "Use",
    bars: [{ label: "ID", value: 92 }],
    source: "Survey",
  }
  assert.equal(slideLayout({ blocks: [chart] }), "grid")
  assert.equal(
    slideLayout({
      blocks: [
        {
          kind: "logos",
          items: [{ name: "Co", role: "Founder", period: "2026" }],
        },
      ],
    }),
    "grid"
  )
})

test("a slide with presenter details is the cover", () => {
  assert.equal(
    slideLayout({
      blocks: [
        { kind: "meta", items: [{ title: "Name", detail: "Role" }] },
        { kind: "figure", name: "dermaga", label: "Quay" },
      ],
    }),
    "cover"
  )
})

test("a slide with the lesson map is a section slide, even with a figure", () => {
  assert.equal(
    slideLayout({
      blocks: [
        { kind: "figure", name: "tangga", label: "Steps" },
        {
          kind: "map",
          items: [{ label: "Branding", tone: "hire" }],
          active: 0,
        },
      ],
    }),
    "section"
  )
})

test("a slide with only the lesson map is the agenda", () => {
  assert.equal(
    slideLayout({
      blocks: [{ kind: "map", items: [{ label: "Part", tone: "ink" }] }],
    }),
    "agenda"
  )
})

test("a figure with points beside it is a showcase, not a part cover", () => {
  assert.equal(
    slideLayout({
      blocks: [
        { kind: "lead", text: "Subtitle" },
        { kind: "figure", name: "toko", label: "Shop" },
        { kind: "bullets", items: ["x"] },
      ],
    }),
    "showcase"
  )
})

test("a slide with a portrait is the profile, even with logos", () => {
  assert.equal(
    slideLayout({
      blocks: [
        { kind: "portrait", src: "/p.webp", width: 3, height: 4, alt: "Me" },
        { kind: "logos", items: [{ name: "Co", role: "Founder" }] },
      ],
    }),
    "profile"
  )
})

test("a slide with score weights uses the weights layout", () => {
  assert.equal(
    slideLayout({
      blocks: [
        { kind: "lead", text: "One team, one brand" },
        { kind: "weights", items: [{ label: "Idea", value: 30 }] },
      ],
    }),
    "weights"
  )
})

test("a slide with a page sketch uses the page layout, even with a framework", () => {
  assert.equal(
    slideLayout({
      blocks: [
        {
          kind: "page",
          bands: [{ label: "Navbar", region: "navbar", fill: "blue" }],
        },
        {
          kind: "framework",
          items: [{ label: "Navbar", text: "Logo", example: "Kala" }],
        },
      ],
    }),
    "page"
  )
})

test("a slide with a headline number is a stat slide, even with charts", () => {
  assert.equal(
    slideLayout({
      blocks: [
        { kind: "stat", value: 92, unit: "%", label: "use AI" },
        {
          kind: "chart",
          title: "By region",
          bars: [{ label: "ID", value: 92 }],
          source: "Survey",
        },
      ],
    }),
    "stat"
  )
})

test("choice polls label their options by text, compare polls by letter", () => {
  const choice = {
    kind: "choice" as const,
    question: "Used AI?",
    options: [
      { id: "yes", label: "Yes" },
      { id: "no", label: "No" },
    ],
  }
  assert.deepEqual(
    pollOptions(choice).map((option) => option.label),
    ["Yes", "No"]
  )
  assert.deepEqual(
    pollOptions(POLL).map((option) => option.label),
    ["A", "B"]
  )
})

const LEVELS: LevelsPoll = {
  kind: "levels",
  isStepped: true,
  question: "Where are you?",
  options: ["one", "two", "three"].map((id) => ({
    id,
    label: id,
    text: id,
    example: id,
  })),
}

const STEPPED_DECK: Slide[] = [
  slide("intro"),
  { ...slide("levels"), poll: LEVELS },
  slide("outro"),
]

test("next reveals each level card before moving to the next slide", () => {
  const moves = [{ slideIndex: 0, slideStep: 0 }]
  for (let turn = 0; turn < 5; turn += 1)
    moves.push(stepDeck(STEPPED_DECK, moves[moves.length - 1], 1))

  assert.deepEqual(moves, [
    { slideIndex: 0, slideStep: 0 },
    { slideIndex: 1, slideStep: 0 },
    { slideIndex: 1, slideStep: 1 },
    { slideIndex: 1, slideStep: 2 },
    { slideIndex: 2, slideStep: 0 },
    { slideIndex: 2, slideStep: 0 },
  ])
})

test("previous from the slide after the levels lands on the fully revealed levels", () => {
  assert.deepEqual(
    stepDeck(STEPPED_DECK, { slideIndex: 2, slideStep: 0 }, -1),
    {
      slideIndex: 1,
      slideStep: 2,
    }
  )
  assert.deepEqual(
    stepDeck(STEPPED_DECK, { slideIndex: 1, slideStep: 1 }, -1),
    {
      slideIndex: 1,
      slideStep: 0,
    }
  )
  assert.deepEqual(
    stepDeck(STEPPED_DECK, { slideIndex: 0, slideStep: 0 }, -1),
    {
      slideIndex: 0,
      slideStep: 0,
    }
  )
})

test("students only receive the level cards the presenter has revealed", () => {
  const deck = toStudentDeck(STEPPED_DECK, {
    phase: "slides",
    maxSlideReached: 1,
    slideIndex: 1,
    slideStep: 1,
  })
  const levels = deck[1]

  assert.equal(levels.status, "open")
  if (levels.status !== "open") return
  assert.equal(levels.revealed, 2)
  assert.equal(levels.steps, 3)
  assert.deepEqual(
    levels.poll && pollOptions(levels.poll).map((option) => option.id),
    ["one", "two"]
  )
  assert.ok(!JSON.stringify(deck).includes('"three"'))
})

test("a levels slide the presenter has moved past shows every card", () => {
  const state = {
    phase: "slides" as const,
    maxSlideReached: 2,
    slideIndex: 2,
    slideStep: 0,
  }
  assert.equal(revealedSteps(STEPPED_DECK[1], 1, state), 3)
})

test("level votes are limited to revealed cards, choice votes to listed options", () => {
  assert.equal(canPickOption(LEVELS, "two", 2), true)
  assert.equal(canPickOption(LEVELS, "three", 2), false)
  assert.equal(canPickOption(POLL, "b", 1), true)
  assert.equal(canPickOption(POLL, "c", 1), false)
})

test("a slide with only text is a statement slide", () => {
  assert.equal(
    slideLayout({ blocks: [{ kind: "lead", text: "Hi" }], poll: null }),
    "statement"
  )
})

test("students never receive a quiz's correct answer with the deck", () => {
  const quiz: Slide = {
    ...slide("quiz"),
    poll: {
      kind: "quiz",
      question: "Which?",
      questions: [
        {
          id: "q",
          question: "Which?",
          options: [
            { id: "a", label: "A", reason: "Wrong because." },
            { id: "b", label: "B", reason: "Right because." },
          ],
          answer: "b",
        },
      ],
    },
  }
  const [shown] = toStudentDeck([quiz], {
    phase: "slides",
    maxSlideReached: 0,
    slideIndex: 0,
    slideStep: 0,
  })

  assert.equal(shown.status, "open")
  if (shown.status !== "open") return
  assert.equal(shown.poll?.kind, "quiz")
  if (shown.poll?.kind !== "quiz") return
  const [question] = shown.poll.questions
  assert.equal(question?.answer, null)
  assert.ok(question?.options.every((option) => option.reason === undefined))
})

test("a quiz option only counts inside its own question", () => {
  const poll: QuizPoll = {
    kind: "quiz",
    question: "Case",
    questions: [
      {
        id: "one",
        question: "1",
        options: [{ id: "a", label: "A" }],
        answer: "a",
      },
      {
        id: "two",
        question: "2",
        options: [{ id: "b", label: "B" }],
        answer: "b",
      },
    ],
  }
  assert.equal(canPickQuizOption(poll, "one", "a"), true)
  assert.equal(canPickQuizOption(poll, "one", "b"), false)
  assert.equal(canPickQuizOption(poll, "three", "a"), false)
  assert.equal(canPickQuizOption(poll, undefined, "a"), false)
})

const CHAT_FRAMES: ChatFrame[] = [
  {
    label: "Percobaan 1",
    messages: [{ id: "ask", from: "user", parts: [{ text: "first ask" }] }],
  },
  {
    label: "Percobaan 1",
    messages: [
      { id: "ask", from: "user", parts: [{ text: "first ask" }] },
      { id: "reply", from: "ai", parts: [{ text: "secret reply" }] },
    ],
  },
  {
    label: "Percobaan 2",
    messages: [{ id: "ask-2", from: "user", parts: [{ text: "better ask" }] }],
  },
]

const CHAT_DECK: Slide[] = [
  slide("intro"),
  { ...slide("chat"), blocks: [{ kind: "chat", frames: CHAT_FRAMES }] },
  slide("outro"),
]

test("each chat frame is one Next press before the deck moves on", () => {
  assert.equal(slideStepCount(CHAT_DECK[1]), 3)
  assert.deepEqual(stepDeck(CHAT_DECK, { slideIndex: 1, slideStep: 2 }, 1), {
    slideIndex: 2,
    slideStep: 0,
  })
  assert.deepEqual(stepDeck(CHAT_DECK, { slideIndex: 2, slideStep: 0 }, -1), {
    slideIndex: 1,
    slideStep: 2,
  })
})

test("students only receive the chat frames the presenter has shown", () => {
  const deck = toStudentDeck(CHAT_DECK, {
    phase: "slides",
    maxSlideReached: 1,
    slideIndex: 1,
    slideStep: 0,
  })
  const chat = deck[1]

  assert.equal(chat.status, "open")
  if (chat.status !== "open") return
  assert.equal(chat.revealed, 1)
  assert.equal(
    chat.blocks[0].kind === "chat" && chat.blocks[0].frames.length,
    1
  )
  assert.ok(!JSON.stringify(deck).includes("secret reply"))
})

test("a chat shows the frame for the current step and never past the last", () => {
  const block = { kind: "chat" as const, frames: CHAT_FRAMES }
  assert.equal(chatFrameIndex(block, 1), 0)
  assert.equal(chatFrameIndex(block, 3), 2)
  assert.equal(chatFrameIndex(block, 9), 2)
  assert.equal(chatFrameIndex(block, 0), 0)
})

test("a chat slide gets the chat layout unless it carries a poll", () => {
  assert.equal(slideLayout(CHAT_DECK[1]), "chat")
})

test("a level poll that isn't stepped shows and accepts every level at once", () => {
  const poll: LevelsPoll = { ...LEVELS, isStepped: false }
  const deck: Slide[] = [{ ...slide("levels"), poll }]
  assert.equal(slideStepCount(deck[0]), 1)
  assert.equal(canPickOption(poll, "three", 1), true)
  const shown = toStudentDeck(deck, {
    phase: "slides",
    maxSlideReached: 0,
    slideIndex: 0,
    slideStep: 0,
  })[0]
  assert.ok(shown.status === "open" && shown.poll)
  if (shown.status !== "open" || !shown.poll) return
  assert.equal(pollOptions(shown.poll).length, 3)
})

const APP_DECK: Slide[] = [
  {
    ...slide("app"),
    blocks: [
      {
        kind: "app",
        chats: ["one"],
        messages: [],
        callouts: [
          { target: "new", label: "New", note: "first" },
          { target: "input", label: "Input", note: "second" },
        ],
      },
    ],
  },
  {
    ...slide("context"),
    blocks: [
      {
        kind: "context",
        messages: [],
        steps: [
          { count: 1, note: "short" },
          { count: 3, note: "long", isBuried: true },
        ],
      },
    ],
  },
]

test("an app tour and a context window take one Next press per step", () => {
  assert.equal(slideStepCount(APP_DECK[0]), 2)
  assert.equal(slideStepCount(APP_DECK[1]), 2)
  assert.equal(slideLayout(APP_DECK[0]), "chat")
  assert.equal(slideLayout(APP_DECK[1]), "chat")
})

test("students only see the callouts and context steps shown so far", () => {
  const [app, context] = toStudentDeck(APP_DECK, {
    phase: "slides",
    maxSlideReached: 1,
    slideIndex: 0,
    slideStep: 0,
  })
  assert.ok(app.status === "open" && context.status === "open")
  if (app.status !== "open" || context.status !== "open") return
  assert.equal(app.blocks[0].kind === "app" && app.blocks[0].callouts.length, 1)
  assert.equal(
    context.blocks[0].kind === "context" && context.blocks[0].steps.length,
    2
  )
  assert.equal(
    steppedNote(app.blocks[0] as SteppedBlock, app.revealed),
    "first"
  )
})

test("frameworks of four or more items wrap into a grid", () => {
  assert.equal(frameworkColumns(2), 2)
  assert.equal(frameworkColumns(3), 3)
  assert.equal(frameworkColumns(4), 2)
  assert.equal(frameworkColumns(5), 3)
  assert.equal(frameworkColumns(6), 3)
})

test("a slide with a screenshot example gets the example layout", () => {
  const example = {
    kind: "example",
    src: "/example.webp",
    width: 1000,
    height: 600,
    alt: "A hero section",
    credit: "Brand, dari unsection.com",
    href: "https://unsection.com/section/brand",
  } as const
  assert.equal(
    slideLayout({ blocks: [{ kind: "lead", text: "Lead" }, example] }),
    "example"
  )
})

test("two screenshot examples side by side get the contrast layout", () => {
  const shot = (label: string) =>
    ({
      kind: "example",
      src: `/${label}.webp`,
      width: 1000,
      height: 600,
      alt: label,
      credit: label,
      label,
    }) as const
  assert.equal(
    slideLayout({ blocks: [shot("Jelek"), shot("Bagus")] }),
    "contrast"
  )
})

test("a featured page sketch gets the anatomy layout, a plain one the page layout", () => {
  const bands = [{ label: "Hero", region: "main" as const }]
  assert.equal(
    slideLayout({
      blocks: [
        { kind: "page", bands, isFeatured: true },
        { kind: "callout", text: "Ask" },
      ],
    }),
    "anatomy"
  )
  assert.equal(slideLayout({ blocks: [{ kind: "page", bands }] }), "page")
})

test("a navbar and footer slide gets the regions layout", () => {
  assert.equal(
    slideLayout({
      blocks: [
        {
          kind: "regions",
          items: [
            {
              label: "Navbar",
              region: "navbar",
              text: "Top",
              points: ["Logo"],
            },
          ],
        },
      ],
    }),
    "regions"
  )
})
