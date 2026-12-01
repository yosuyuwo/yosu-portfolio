import assert from "node:assert/strict"
import { test } from "node:test"

import type { Slide } from "./deck"
import { slideNoteKey, speakerNotes } from "./notes"

const base: Slide = {
  id: "intro",
  title: "Intro",
  blocks: [],
  notes: "Default",
}

test("speaker notes fall back to the deck when nothing is saved", () => {
  assert.equal(speakerNotes(base, {}), "Default")
})

test("saved speaker notes win, even when emptied", () => {
  assert.equal(speakerNotes(base, { [slideNoteKey("intro")]: "Mine" }), "Mine")
  assert.equal(speakerNotes(base, { [slideNoteKey("intro")]: "" }), "")
})
