import assert from "node:assert/strict"
import { test } from "node:test"

import type { Slide } from "./deck"
import { handoutSlides, teamSummaryPath } from "./handout"

function slide(id: string): Slide {
  return { id, title: id, blocks: [], notes: "" }
}

test("handoutSlides drops the hackathon slides and keeps the order", () => {
  const deck = [
    "title",
    "part-hackathon",
    "hackathon",
    "scoring",
    "prize",
    "happy-prompting",
  ].map(slide)

  const ids = handoutSlides(deck).map((item) => item.id)

  assert.deepEqual(ids, ["title", "happy-prompting"])
})

test("the summary path carries the team", () => {
  assert.equal(teamSummaryPath(), "/download/summary")
  assert.equal(teamSummaryPath("a b"), "/download/summary?team=a%20b")
})
