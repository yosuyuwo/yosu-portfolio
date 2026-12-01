import assert from "node:assert/strict"
import { test } from "node:test"

import { isCiputraHost, isCiputraRoutePath, toCiputraRoutePath } from "./host"

const SITE_URL = "https://ciputra.example.com"

test("matches the configured host, ignoring case and port", () => {
  assert.equal(isCiputraHost("ciputra.example.com", SITE_URL), true)
  assert.equal(isCiputraHost("CIPUTRA.example.com:3002", SITE_URL), true)
})

test("rejects other hosts, lookalikes, and a missing config", () => {
  assert.equal(isCiputraHost("example.com", SITE_URL), false)
  assert.equal(isCiputraHost("ciputra.example.com.evil.io", SITE_URL), false)
  assert.equal(isCiputraHost("ciputra.example.com", undefined), false)
  assert.equal(isCiputraHost(null, SITE_URL), false)
})

test("recognises the internal route prefix only as a whole segment", () => {
  assert.equal(isCiputraRoutePath("/ciputra"), true)
  assert.equal(isCiputraRoutePath("/ciputra/material"), true)
  assert.equal(isCiputraRoutePath("/ciputrax"), false)
})

test("maps public paths onto the internal route group once", () => {
  assert.equal(toCiputraRoutePath("/"), "/ciputra")
  assert.equal(toCiputraRoutePath("/material"), "/ciputra/material")
  assert.equal(toCiputraRoutePath("/ciputra/material"), "/ciputra/material")
})
