import assert from "node:assert/strict"
import { test } from "node:test"

import {
  findReturningStudent,
  initials,
  normalizeSessionCode,
} from "./identity"

test("typed session codes are forgiving about case and spacing", () => {
  assert.equal(normalizeSessionCode(" ciput-ra "), "CIPUTRA")
})

test("initials come from the first and last word", () => {
  assert.equal(initials("Rina Putri Wijaya"), "RW")
  assert.equal(initials("budi"), "BU")
  assert.equal(initials("   "), "?")
})

test("a returning name finds the student who joined first, ignoring case and spacing", () => {
  const students = [
    { id: "a", name: "Yosu" },
    { id: "b", name: "Rina Putri" },
    { id: "c", name: "yosu" },
  ]
  assert.equal(findReturningStudent(students, "  YOSU ")?.id, "a")
  assert.equal(findReturningStudent(students, "rina   putri")?.id, "b")
  assert.equal(findReturningStudent(students, "Budi"), undefined)
})
