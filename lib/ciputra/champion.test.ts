import assert from "node:assert/strict"
import { test } from "node:test"

import { rankPoints, type JudgeRatings } from "./champion"
import {
  promptAverage,
  rankChampion,
  sharedRank,
  weightedAverage,
  type JudgeScore,
  type PeerVote,
} from "./results"

const TEAMS = [
  { id: "a", name: "Alpha", mascot: "fox" },
  { id: "b", name: "Bravo", mascot: "owl" },
  { id: "c", name: "Charlie", mascot: "frog" },
]

const peer = (teamId: string, rating: number): PeerVote => ({
  teamId,
  idea: rating,
  moodboard: rating,
  pitch: rating,
})

const ratings = (aspects: number, prompt: number): JudgeRatings => ({
  idea: aspects,
  moodboard: aspects,
  pitch: aspects,
  efficiency: prompt,
  insight: prompt,
  accuracy: prompt,
})

const judge = (
  teamId: string,
  judgeId: string,
  aspects: number,
  prompt: number
): JudgeScore => ({ teamId, judgeId, ...ratings(aspects, prompt) })

test("proposition and design fit pay the most rank points, then pitch and prompt", () => {
  assert.equal(rankPoints("moodboard", 1), 40)
  assert.equal(rankPoints("idea", 1), 40)
  assert.equal(rankPoints("pitch", 1), 10)
  assert.equal(rankPoints("prompt", 1), 10)
  assert.equal(rankPoints("moodboard", 3), 12)
})

test("only the top three in a section earn its points", () => {
  assert.equal(rankPoints("idea", 4), 0)
  assert.equal(rankPoints("idea", null), 0)
})

test("equal averages share a rank, and the next rank is skipped", () => {
  const values = [4.5, 4.5, 3, null]
  assert.equal(sharedRank(4.5, values), 1)
  assert.equal(sharedRank(3, values), 3)
  assert.equal(sharedRank(null, values), null)
})

test("a judge's rating counts as five classmate votes", () => {
  assert.equal(weightedAverage([1, 1, 1, 1, 1], [5]), 3)
  assert.equal(weightedAverage([4, 2], []), 3)
  assert.equal(weightedAverage([], [4, 5]), 4.5)
  assert.equal(weightedAverage([], []), null)
})

test("the prompt score averages the three criteria across judges", () => {
  assert.equal(
    promptAverage([
      { ...ratings(3, 0), efficiency: 5, insight: 4, accuracy: 3 },
      ratings(3, 2),
    ]),
    3
  )
  assert.equal(promptAverage([]), null)
})

test("teams are ranked by the combined score, unscored teams last", () => {
  const ranking = rankChampion(
    TEAMS,
    [peer("a", 3), peer("a", 3), peer("b", 5)],
    [judge("a", "j1", 5, 5), judge("b", "j1", 3, 1)]
  )

  assert.deepEqual(
    ranking.map((entry) => [entry.team.id, entry.rank]),
    [
      ["a", 1],
      ["b", 2],
      ["c", null],
    ]
  )
  const alpha = ranking[0]
  assert.equal(alpha?.idea, 4.43)
  assert.equal(alpha?.prompt, 5)
  assert.equal(alpha?.peerVotes, 2)
  assert.equal(alpha?.judgeVotes, 1)
})

test("teams with the same score share a rank", () => {
  const ranking = rankChampion(TEAMS, [peer("a", 4), peer("b", 4)], [])

  assert.deepEqual(
    ranking.slice(0, 2).map((entry) => entry.rank),
    [1, 1]
  )
})

test("the total adds every section's rank points and the raw quiz points", () => {
  const ranking = rankChampion(
    TEAMS,
    [peer("a", 5), peer("b", 3)],
    [judge("a", "j1", 5, 5), judge("b", "j1", 3, 3)],
    { b: 12 }
  )
  const alpha = ranking.find((entry) => entry.team.id === "a")
  const bravo = ranking.find((entry) => entry.team.id === "b")

  assert.equal(alpha?.score, 40 + 40 + 10 + 10)
  assert.equal(bravo?.score, 28 + 28 + 7 + 7 + 12)
  assert.equal(bravo?.quiz, 12)
  assert.equal(bravo?.points.moodboard, 28)
})

test("a team with only quiz points is still ranked", () => {
  const ranking = rankChampion(TEAMS, [], [], { c: 8 })

  assert.deepEqual(
    ranking.map((entry) => [entry.team.id, entry.rank]),
    [
      ["c", 1],
      ["a", null],
      ["b", null],
    ]
  )
})
