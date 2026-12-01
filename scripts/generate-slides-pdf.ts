import { execFile } from "node:child_process"
import { access, mkdir, readFile } from "node:fs/promises"
import { get } from "node:http"
import path from "node:path"
import { promisify } from "node:util"

import {
  RENDER_SLIDES_PATH,
  slidesPdfKey,
  slidesPdfName,
} from "@/lib/ciputra/handout"
import { ciputraSiteUrls, parseSiteArg } from "@/lib/ciputra/host"

const SITE = parseSiteArg(process.argv[2])
const SLIDES_PDF_KEY = slidesPdfKey(SITE)
const SLIDES_PDF_NAME = slidesPdfName(SITE)

const run = promisify(execFile)

const SLIDES_PDF_FILE = path.join(process.cwd(), "out", SLIDES_PDF_KEY)
// short, so a regenerated deck reaches students within minutes under the same key
const CACHE_CONTROL = "public, max-age=300"

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter((candidate): candidate is string => Boolean(candidate))

const RENDER_BUDGET_MS = 20_000
const LANDSCAPE_MEDIA_BOX =
  /\/MediaBox\s*\[\s*0\s+0\s+960(?:\.0+)?\s+540(?:\.0+)?\s*\]/g

async function findChrome(): Promise<string> {
  for (const candidate of CHROME_CANDIDATES) {
    try {
      await access(candidate)
      return candidate
    } catch {
      continue
    }
  }
  throw new Error("No Chrome or Edge found. Set CHROME_PATH to its executable.")
}

// Node can't resolve *.localhost the way browsers do, so dial loopback and keep the Host header
function statusOf(url: URL): Promise<number> {
  return new Promise((resolve) => {
    const request = get(
      {
        host: url.hostname.endsWith(".localhost") ? "127.0.0.1" : url.hostname,
        port: url.port,
        path: url.pathname,
        headers: { host: url.host },
      },
      (response) => {
        response.resume()
        resolve(response.statusCode ?? 0)
      }
    )
    request.on("error", () => resolve(0))
  })
}

async function renderUrl(): Promise<string> {
  const siteUrl = ciputraSiteUrls()[SITE]
  if (!siteUrl)
    throw new Error(`The ${SITE} site URL is not set in .env.local.`)
  const url = new URL(RENDER_SLIDES_PATH, siteUrl)
  if ((await statusOf(url)) !== 200) {
    throw new Error(
      `Could not load ${url}. Start the dev server with \`pnpm dev\` first.`
    )
  }
  return url.toString()
}

async function assertLandscape(file: string): Promise<number> {
  const pdf = (await readFile(file)).toString("latin1")
  const pageCount = (pdf.match(/\/Type\s*\/Page\b/g) ?? []).length
  const landscapeCount = (pdf.match(LANDSCAPE_MEDIA_BOX) ?? []).length
  if (
    pageCount === 0 ||
    landscapeCount !== pageCount ||
    /\/Rotate\s+[1-9]/.test(pdf)
  ) {
    throw new Error(
      `Expected ${pageCount} unrotated 960x540pt pages, found ${landscapeCount}.`
    )
  }
  return pageCount
}

async function main() {
  const [chrome, url] = await Promise.all([findChrome(), renderUrl()])
  await mkdir(path.dirname(SLIDES_PDF_FILE), { recursive: true })
  await run(chrome, [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    "--force-prefers-reduced-motion",
    `--virtual-time-budget=${RENDER_BUDGET_MS}`,
    `--print-to-pdf=${SLIDES_PDF_FILE}`,
    url,
  ])
  const pageCount = await assertLandscape(SLIDES_PDF_FILE)
  process.stdout.write(`Wrote ${pageCount} slides to ${SLIDES_PDF_FILE}\n`)
  await upload()
}

function requireEnv(name: string): string {
  const value = process.env[name]
  if (!value) throw new Error(`${name} is not set (see .env.example)`)
  return value
}

async function upload() {
  const remote = process.env.R2_RCLONE_REMOTE ?? "r2"
  const target = `${remote}:${requireEnv("R2_BUCKET")}/${SLIDES_PDF_KEY}`
  await run("rclone", [
    "copyto",
    "--s3-no-check-bucket",
    SLIDES_PDF_FILE,
    target,
    "--header-upload",
    "Content-Type: application/pdf",
    "--header-upload",
    `Content-Disposition: attachment; filename="${SLIDES_PDF_NAME}"`,
    "--header-upload",
    `Cache-Control: ${CACHE_CONTROL}`,
  ])
  process.stdout.write(`Uploaded to ${target}\n`)
}

main().catch((error: unknown) => {
  process.stderr.write(`${error instanceof Error ? error.message : error}\n`)
  process.exit(1)
})
