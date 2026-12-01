import assert from "node:assert/strict"
import { test } from "node:test"

import {
  byAnswerOrder,
  finishedTeams,
  isQuizRevealed,
  QUIZ_MAX_POINTS,
  QUIZ_MIN_CORRECT_POINTS,
  QUIZ_WINDOW_MS,
  quizPoints,
  quizTotals,
  quizWindowMs,
} from "./quiz"

test("an instant correct answer earns the most points", () => {
  assert.equal(quizPoints(true, 0), QUIZ_MAX_POINTS)
})

test("a correct answer loses points the later it comes", () => {
  const early = quizPoints(true, 2_000)
  const late = quizPoints(true, 15_000)
  assert.ok(early > late)
})

test("a very late correct answer still earns the minimum", () => {
  assert.equal(quizPoints(true, QUIZ_WINDOW_MS * 5), QUIZ_MIN_CORRECT_POINTS)
})

test("a wrong answer earns nothing, however fast", () => {
  assert.equal(quizPoints(false, 0), 0)
})

test("a clock skew before the quiz opened counts as instant", () => {
  assert.equal(quizPoints(true, -500), QUIZ_MAX_POINTS)
})

test("team totals add up every quiz the team answered", () => {
  const totals = quizTotals([
    { teamId: "a", points: 10 },
    { teamId: "b", points: 0 },
    { teamId: "a", points: 7 },
  ])
  assert.deepEqual(totals, { a: 17, b: 0 })
})

test("answers are listed fastest first", () => {
  const ordered = byAnswerOrder([
    { id: "late", answeredAt: "2026-12-03T09:00:05.000Z" },
    { id: "first", answeredAt: "2026-12-03T09:00:01.000Z" },
  ])
  assert.deepEqual(
    ordered.map((answer) => answer.id),
    ["first", "late"]
  )
})

test("the answer stays hidden while a team is still thinking", () => {
  assert.equal(isQuizRevealed(false, 3, 4), false)
})

test("the answer comes out once every team has answered", () => {
  assert.equal(isQuizRevealed(false, 4, 4), true)
})

test("the presenter can show the answer before every team answers", () => {
  assert.equal(isQuizRevealed(true, 1, 4), true)
})

test("an empty room never reveals by itself", () => {
  assert.equal(isQuizRevealed(false, 0, 0), false)
})

test("a team only finishes a case once it answered every question", () => {
  const answers = [
    { teamId: "a", questionId: "one" },
    { teamId: "a", questionId: "two" },
    { teamId: "b", questionId: "one" },
    { teamId: "b", questionId: "one" },
  ]
  assert.equal(finishedTeams(answers, 2), 1)
})

test("a longer case gives teams a longer window for full points", () => {
  assert.equal(quizWindowMs(4), QUIZ_WINDOW_MS * 4)
  assert.equal(
    quizPoints(true, QUIZ_WINDOW_MS, quizWindowMs(4)) > QUIZ_MIN_CORRECT_POINTS,
    true
  )
})
