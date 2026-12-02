import assert from "node:assert/strict"
import { test } from "node:test"

import {
  createStudentTeamInput,
  createTimerInput,
  joinInput,
  joinTeamInput,
  pitchVoteInput,
  shareLinkSchema,
  submissionFormSchema,
  renameStudentInput,
  toSubmissionInput,
} from "./schemas"

test("joining normalises the session code and trims the name", () => {
  assert.deepEqual(
    joinInput.parse({ name: "  Rina ", sessionCode: "ciputra" }),
    {
      name: "Rina",
      sessionCode: "CIPUTRA",
    }
  )
})

test("joining needs a name and a 4 to 8 character session code", () => {
  assert.equal(
    joinInput.safeParse({ name: " ", sessionCode: "TEST" }).success,
    false
  )
  assert.equal(
    joinInput.safeParse({ name: "Rina", sessionCode: "ABC" }).success,
    false
  )
  assert.equal(
    joinInput.safeParse({ name: "Rina", sessionCode: "TOOLONGCODE" }).success,
    false
  )
})

test("a new team needs a name and one of our mascots", () => {
  assert.equal(
    createStudentTeamInput.safeParse({ name: "Kopi Kita", mascot: "fox" })
      .success,
    true
  )
  assert.equal(
    createStudentTeamInput.safeParse({ name: "Kopi Kita", mascot: "dragon" })
      .success,
    false
  )
})

test("joining a team needs a picked team id", () => {
  const teamId = "6f1c2a52-6a4e-4a5c-9a43-2c1f0d8e9b10"
  assert.deepEqual(joinTeamInput.parse({ teamId }), { teamId })
  assert.equal(joinTeamInput.safeParse({ teamId: "" }).success, false)
})

test("renaming trims the name and refuses a blank one", () => {
  assert.deepEqual(renameStudentInput.parse({ name: "  Rina P " }), {
    name: "Rina P",
  })
  assert.equal(renameStudentInput.safeParse({ name: "   " }).success, false)
})

test("share links must be full https links", () => {
  assert.equal(
    shareLinkSchema.safeParse("https://chatgpt.com/share/abc").success,
    true
  )
  assert.equal(shareLinkSchema.safeParse("javascript:alert(1)").success, false)
  assert.equal(shareLinkSchema.safeParse("http://example.com").success, false)
  assert.equal(
    shareLinkSchema.safeParse("chatgpt.com/share/abc").success,
    false
  )
})

test("pitch ratings are whole numbers from 1 to 5", () => {
  const teamId = "6f1c2b8e-7c1e-4a51-9a9e-2a0f1d3b4c5d"
  assert.equal(
    pitchVoteInput.safeParse({ teamId, idea: 5, moodboard: 3, pitch: 1 })
      .success,
    true
  )
  assert.equal(
    pitchVoteInput.safeParse({ teamId, idea: 0, moodboard: 3, pitch: 3 })
      .success,
    false
  )
  assert.equal(
    pitchVoteInput.safeParse({ teamId, idea: 4.5, moodboard: 3, pitch: 3 })
      .success,
    false
  )
})

test("blank share link rows are allowed in the form and dropped on save", () => {
  const values = submissionFormSchema.parse({
    companyName: "Kopi Kita",
    problem: "Office workers in Tokyo want good coffee at their desk",
    targetCountry: "Japan",
    pricing: "¥1,200 for 10 drip bags",
    pitchScript: "",
    bestPrompt: "Kamu brand strategist untuk UMKM sambal.",
    differentiator: "Drip bags roasted the week they ship",
    facts: "¥1,200 for 10 drip bags, ships from Osaka",
    feel: "Warm and quiet, like a small kissaten",
    shareLinks: [
      "https://chatgpt.com/share/a",
      "",
      "https://claude.ai/share/b",
    ],
    pitchFileId: null,
    logoFileId: null,
    posterFileId: null,
    slidesFileId: null,
    screenshotFileIds: [],
  })

  assert.deepEqual(toSubmissionInput(values).shareLinks, [
    "https://chatgpt.com/share/a",
    "https://claude.ai/share/b",
  ])
})

test("a timer keeps its subtitle and slide tone, and a blank subtitle becomes none", () => {
  const timer = createTimerInput.parse({
    label: " Build ",
    subtitle: "  ",
    minutes: 35,
    tone: "violet",
  })
  assert.deepEqual(timer, {
    label: "Build",
    subtitle: null,
    minutes: 35,
    tone: "violet",
  })
})

test("a timer rejects a tone the slides do not have", () => {
  const result = createTimerInput.safeParse({
    label: "Build",
    minutes: 35,
    tone: "neon",
  })
  assert.equal(result.success, false)
})
