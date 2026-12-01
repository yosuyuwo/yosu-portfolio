import assert from "node:assert/strict"
import { test } from "node:test"

import { adjustTimer, pauseTimer, startTimer } from "./timer"

const NOW = Date.parse("2026-12-03T09:00:00.000Z")
const at = (seconds: number) => new Date(NOW + seconds * 1000).toISOString()

test("starting a picked timer runs it for the seconds it holds", () => {
  assert.deepEqual(startTimer({ endsAt: null, seconds: 180 }, NOW), {
    endsAt: at(180),
    seconds: null,
  })
})

test("starting a running timer changes nothing", () => {
  const running = { endsAt: at(60), seconds: null }
  assert.deepEqual(startTimer(running, NOW), running)
})

test("pausing keeps the seconds left", () => {
  assert.deepEqual(pauseTimer({ endsAt: at(95), seconds: null }, NOW), {
    endsAt: null,
    seconds: 95,
  })
})

test("pausing a finished timer keeps zero", () => {
  assert.deepEqual(pauseTimer({ endsAt: at(-10), seconds: null }, NOW), {
    endsAt: null,
    seconds: 0,
  })
})

test("adding time to a running timer moves its end", () => {
  assert.deepEqual(adjustTimer({ endsAt: at(60), seconds: null }, 180, NOW), {
    endsAt: at(240),
    seconds: null,
  })
})

test("adding time to a finished timer counts from now", () => {
  assert.deepEqual(adjustTimer({ endsAt: at(-30), seconds: null }, 60, NOW), {
    endsAt: at(60),
    seconds: null,
  })
})

test("taking time off a running timer never ends it in the past", () => {
  assert.deepEqual(adjustTimer({ endsAt: at(60), seconds: null }, -300, NOW), {
    endsAt: at(0),
    seconds: null,
  })
})

test("adjusting a waiting timer changes its seconds, never below zero", () => {
  assert.deepEqual(adjustTimer({ endsAt: null, seconds: 120 }, 60, NOW), {
    endsAt: null,
    seconds: 180,
  })
  assert.deepEqual(adjustTimer({ endsAt: null, seconds: 120 }, -300, NOW), {
    endsAt: null,
    seconds: 0,
  })
})
