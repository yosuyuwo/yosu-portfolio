import { z } from "zod"

export const MAX_PAGE_HTML = 2_000_000
export const HTML_MIME = "text/html"

// never add allow-same-origin or allow-popups-to-escape-sandbox: student pages must not reach the site or its tab
export const STUDENT_PAGE_SANDBOX = "allow-scripts allow-popups"

const MAX_SLUG = 80
const HTML_MARKER = /<[a-z!][^>]*>/i

export function toSlug(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, MAX_SLUG)
    .replace(/-+$/, "")
}

export function pageSlug(companyName: string, name: string): string {
  return toSlug(`${companyName} ${name}`)
}

export function pickPageSlug(
  slug: string,
  takenSlugs: ReadonlySet<string>
): string {
  if (!takenSlugs.has(slug)) return slug
  let suffix = 2
  while (takenSlugs.has(`${slug}-${suffix}`)) suffix += 1
  return `${slug}-${suffix}`
}

const feedback = z.string().trim().max(2000)

export const studentPageInput = z
  .object({
    name: z.string().trim().max(80),
    companyName: z.string().trim().max(80),
    html: z
      .string()
      .trim()
      .max(MAX_PAGE_HTML, "This page is over 2 MB. Use smaller images."),
    showOnBlog: z.boolean(),
    funRating: z.number().int().min(1).max(5).nullable(),
    fun: feedback,
    dragged: feedback,
    missing: feedback,
  })
  .superRefine((value, ctx) => {
    const issue = (path: string, message: string) =>
      ctx.addIssue({ code: "custom", path: [path], message })

    if (value.funRating === null) {
      issue("funRating", "Pilih seberapa seru kelasnya")
    }
    if (!hasPage(value)) return
    if (!value.companyName) {
      issue("companyName", "Add your company name")
    } else if (!toSlug(value.companyName)) {
      issue("companyName", "Use at least one letter or number")
    }
    if (!value.html) {
      issue("html", "Add your page's HTML")
    } else if (!HTML_MARKER.test(value.html)) {
      issue(
        "html",
        "This doesn't look like HTML. Copy the code, not the preview."
      )
    }
    if (!value.name) issue("name", "Add your name, it goes in the link")
  })

export type StudentPageInput = z.infer<typeof studentPageInput>

export function hasPage(
  value: Pick<StudentPageInput, "companyName" | "html">
): boolean {
  return Boolean(value.companyName || value.html)
}

export const studentPageIdInput = z.object({ id: z.uuid() })

export function isHtmlFile(file: { name: string; mime: string | null }) {
  return file.mime === HTML_MIME || /\.html?$/i.test(file.name)
}
