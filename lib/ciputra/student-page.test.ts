import assert from "node:assert/strict"
import { test } from "node:test"

import {
  hasPage,
  isHtmlFile,
  pageSlug,
  pickPageSlug,
  studentPageInput,
  toSlug,
} from "./student-page"

const FEEDBACK_ONLY = {
  name: "Yosua",
  companyName: "",
  html: "",
  showOnBlog: false,
  funRating: 4,
  fun: "Bikin halaman sendiri",
  dragged: "",
  missing: "",
}

const WITH_PAGE = {
  ...FEEDBACK_ONLY,
  companyName: " Toko Kue ",
  html: "<!doctype html><title>Toko Kue</title>",
  showOnBlog: true,
}

function errorPaths(input: unknown): string[] {
  const result = studentPageInput.safeParse(input)
  return result.success
    ? []
    : result.error.issues.map((issue) => issue.path.join("."))
}

test("slugs follow url rules: lowercase, ascii, hyphens", () => {
  assert.equal(toSlug("Toko Kue"), "toko-kue")
  assert.equal(toSlug("  Café & Co.  "), "cafe-co")
  assert.equal(toSlug("Rupa---Konveksi!!"), "rupa-konveksi")
  assert.equal(toSlug("🙂🙂"), "")
})

test("the page link joins the company name and the student's name", () => {
  assert.equal(pageSlug("Toko Kue", "Yosua"), "toko-kue-yosua")
  assert.equal(pageSlug("Kopi Sore", "Arya Pratama"), "kopi-sore-arya-pratama")
})

test("a taken link gets a number on the end", () => {
  assert.equal(pickPageSlug("toko-kue-yosua", new Set()), "toko-kue-yosua")
  assert.equal(
    pickPageSlug("toko-kue-yosua", new Set(["toko-kue-yosua"])),
    "toko-kue-yosua-2"
  )
  assert.equal(
    pickPageSlug(
      "toko-kue-yosua",
      new Set(["toko-kue-yosua", "toko-kue-yosua-2"])
    ),
    "toko-kue-yosua-3"
  )
})

test("feedback alone is enough; the page is optional", () => {
  const parsed = studentPageInput.parse(FEEDBACK_ONLY)
  assert.equal(hasPage(parsed), false)
})

test("the fun rating is required, the written answers are not", () => {
  assert.deepEqual(errorPaths({ ...FEEDBACK_ONLY, funRating: null }), [
    "funRating",
  ])
  assert.deepEqual(errorPaths({ ...FEEDBACK_ONLY, fun: "" }), [])
})

test("the fun rating is a whole number from 1 to 5", () => {
  assert.deepEqual(errorPaths({ ...FEEDBACK_ONLY, funRating: 0 }), [
    "funRating",
  ])
  assert.deepEqual(errorPaths({ ...FEEDBACK_ONLY, funRating: 6 }), [
    "funRating",
  ])
  assert.deepEqual(errorPaths({ ...FEEDBACK_ONLY, funRating: 2.5 }), [
    "funRating",
  ])
})

test("a page needs the company name, the html and a name", () => {
  assert.deepEqual(errorPaths({ ...WITH_PAGE, companyName: "" }), [
    "companyName",
  ])
  assert.deepEqual(errorPaths({ ...WITH_PAGE, html: "" }), ["html"])
  assert.deepEqual(errorPaths({ ...WITH_PAGE, name: " " }), ["name"])
})

test("page html has to look like html", () => {
  assert.deepEqual(errorPaths({ ...WITH_PAGE, html: "just some text" }), [
    "html",
  ])
})

test("a company name needs a letter or number for its link", () => {
  assert.deepEqual(errorPaths({ ...WITH_PAGE, companyName: "🙂" }), [
    "companyName",
  ])
})

test("a full page parses with trimmed text", () => {
  const parsed = studentPageInput.parse(WITH_PAGE)
  assert.equal(parsed.companyName, "Toko Kue")
  assert.equal(hasPage(parsed), true)
})

test("html files are spotted by type or by extension", () => {
  assert.equal(isHtmlFile({ name: "page.txt", mime: "text/html" }), true)
  assert.equal(isHtmlFile({ name: "Kopi.HTML", mime: null }), true)
  assert.equal(isHtmlFile({ name: "index.htm", mime: "" }), true)
  assert.equal(isHtmlFile({ name: "notes.md", mime: "text/markdown" }), false)
})
