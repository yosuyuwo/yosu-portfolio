import assert from "node:assert/strict"
import { test } from "node:test"

import { initials, normalizeSessionCode } from "./identity"

test("typed session codes are forgiving about case and spacing", () => {
  assert.equal(normalizeSessionCode(" ciput-ra "), "CIPUTRA")
})

test("initials come from the first and last word", () => {
  assert.equal(initials("Rina Putri Wijaya"), "RW")
  assert.equal(initials("budi"), "BU")
  assert.equal(initials("   "), "?")
})
