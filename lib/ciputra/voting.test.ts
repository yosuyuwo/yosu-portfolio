import assert from "node:assert/strict"
import { test } from "node:test"

import {
  canSeePollResults,
  canSeeScores,
  canVoteInPoll,
  checkPitchVote,
} from "./voting"

const PITCHING = {
  phase: "pitching" as const,
  pitchingTeamId: "team-a",
  targetTeamId: "team-a",
  voterTeamId: "team-b",
}

test("a student can vote for the team that is pitching now", () => {
  assert.equal(checkPitchVote(PITCHING), null)
})

test("a student can't vote for their own team", () => {
  assert.equal(
    checkPitchVote({ ...PITCHING, voterTeamId: "team-a" }),
    "own-team"
  )
})

test("a vote is refused once the presenter moves to the next team", () => {
  assert.equal(
    checkPitchVote({ ...PITCHING, pitchingTeamId: "team-c" }),
    "not-current-team"
  )
})

test("nobody can vote outside the pitching phase", () => {
  assert.equal(
    checkPitchVote({ ...PITCHING, phase: "hackathon" }),
    "not-pitching"
  )
  assert.equal(
    checkPitchVote({ ...PITCHING, pitchingTeamId: null }),
    "not-pitching"
  )
})

test("scores stay hidden until reveal, for everyone", () => {
  assert.equal(canSeeScores({ isRevealed: false }), false)
  assert.equal(canSeeScores({ isRevealed: true }), true)
})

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
