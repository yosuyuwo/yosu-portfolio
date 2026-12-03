import assert from "node:assert/strict"
import { test } from "node:test"

import { canSeePollResults, canVoteInPoll } from "./voting"

test("students can vote on any slide already shown, not ahead", () => {
  const state = { phase: "slides" as const, maxSlideReached: 3 }
  assert.equal(canVoteInPoll(3, state), true)
  assert.equal(canVoteInPoll(1, state), true)
  assert.equal(canVoteInPoll(4, state), false)
  assert.equal(
    canVoteInPoll(9, { phase: "hackathon", maxSlideReached: 3 }),
    true
  )
})

test("poll results need the presenter to show them", () => {
  assert.equal(canSeePollResults({ showResults: false }, false), false)
  assert.equal(canSeePollResults({ showResults: false }, true), true)
  assert.equal(canSeePollResults({ showResults: true }, false), true)
})
