import assert from "node:assert/strict"
import { test } from "node:test"

import { checkUpload, formatBytes, resolveMime, toStorageName } from "./files"

const MB = 1024 * 1024

test("accepts allowed types within their size limit", () => {
  assert.equal(checkUpload({ mime: "image/png", size: 4 * MB }), null)
  assert.equal(checkUpload({ mime: "application/pdf", size: 19 * MB }), null)
})

test("rejects unknown types, empty files and oversized files", () => {
  assert.equal(
    checkUpload({ mime: "application/x-msdownload", size: 10 }),
    "type"
  )
  assert.equal(checkUpload({ mime: "image/svg+xml", size: 10 }), "type")
  assert.equal(checkUpload({ mime: "image/png", size: 0 }), "empty")
  assert.equal(checkUpload({ mime: "image/png", size: 6 * MB }), "size")
})

test("storage names drop path separators and odd characters", () => {
  assert.equal(toStorageName("../../etc/passwd"), "..-..-etc-passwd")
  assert.equal(
    toStorageName("Pitch deck (final).pptx"),
    "Pitch-deck-final-.pptx"
  )
  assert.equal(toStorageName("???"), "file")
})

test("file sizes read like a person would say them", () => {
  assert.equal(formatBytes(512), "512 B")
  assert.equal(formatBytes(2048), "2 KB")
  assert.equal(formatBytes(3.5 * MB), "3.5 MB")
})

test("markdown files without a reported type are still recognised", () => {
  assert.equal(resolveMime("notes.MD", ""), "text/markdown")
  assert.equal(resolveMime("photo.png", "image/png"), "image/png")
  assert.equal(resolveMime("mystery", ""), "")
})
