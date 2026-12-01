import assert from "node:assert/strict"
import { test } from "node:test"

import { cn } from "./utils"

test("a squircle class replaces a primitive's rounded class", () => {
  assert.equal(cn("rounded-md px-2", "squircle"), "px-2 squircle")
  assert.equal(cn("rounded-lg", "squircle-lg"), "squircle-lg")
  assert.equal(cn("rounded-md", "squircle-around-2"), "squircle-around-2")
})

test("a later rounded class still wins over a squircle", () => {
  assert.equal(cn("squircle", "rounded-none"), "rounded-none")
})
