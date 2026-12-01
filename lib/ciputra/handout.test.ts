import assert from "node:assert/strict"
import { test } from "node:test"

import type { Slide } from "./deck"
import {
  cheatsheetPath,
  handoutSlides,
  teamSummaryPath,
  toCheatsheetLang,
} from "./handout"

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

test("toCheatsheetLang falls back to Bahasa for unknown values", () => {
  assert.equal(toCheatsheetLang("en"), "en")
  assert.equal(toCheatsheetLang("id"), "id")
  assert.equal(toCheatsheetLang("fr"), "id")
  assert.equal(toCheatsheetLang(undefined), "id")
})

test("download paths carry the language and team", () => {
  assert.equal(cheatsheetPath("en"), "/download/cheatsheet?lang=en")
  assert.equal(teamSummaryPath(), "/download/summary")
  assert.equal(teamSummaryPath("a b"), "/download/summary?team=a%20b")
})
