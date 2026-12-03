import assert from "node:assert/strict"
import { test } from "node:test"

import {
  createStudentTeamInput,
  createTimerInput,
  joinInput,
  joinTeamInput,
  shareLinkSchema,
  renameStudentInput,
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
