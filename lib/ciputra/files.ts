const MB = 1024 * 1024

export const UPLOAD_LIMITS: Readonly<Record<string, number>> = {
  "image/png": 5 * MB,
  "image/jpeg": 5 * MB,
  "image/webp": 5 * MB,
  "application/pdf": 20 * MB,
  "application/vnd.openxmlformats-officedocument.presentationml.presentation":
    20 * MB,
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
    10 * MB,
  "text/plain": 1 * MB,
  "text/markdown": 1 * MB,
  "text/html": 2 * MB,
}

export const UPLOAD_ACCEPT = Object.keys(UPLOAD_LIMITS).join(",")

export const UPLOAD_EXTENSIONS: Readonly<Record<string, readonly string[]>> = {
  "image/png": [".png"],
  "image/jpeg": [".jpg", ".jpeg"],
  "image/webp": [".webp"],
  "application/pdf": [".pdf"],
  "application/vnd.openxmlformats-officedocument.presentationml.presentation": [
    ".pptx",
  ],
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [
    ".docx",
  ],
  "text/plain": [".txt"],
  "text/markdown": [".md"],
  "text/html": [".html", ".htm"],
}

export const MAX_FILES_PER_TEAM = 150
export const MAX_FOLDERS_PER_TEAM = 30

const MIME_BY_EXTENSION: Readonly<Record<string, string>> = {
  md: "text/markdown",
  txt: "text/plain",
  html: "text/html",
  htm: "text/html",
}

// some browsers report an empty type for .md files
export function resolveMime(fileName: string, reportedType: string): string {
  if (reportedType) return reportedType
  const extension = fileName.split(".").pop()?.toLowerCase() ?? ""
  return MIME_BY_EXTENSION[extension] ?? ""
}

export type UploadProblem = "type" | "size" | "empty"

export function checkUpload(file: {
  mime: string
  size: number
}): UploadProblem | null {
  const limit = UPLOAD_LIMITS[file.mime]
  if (limit === undefined) return "type"
  if (file.size <= 0) return "empty"
  if (file.size > limit) return "size"
  return null
}

export const UPLOAD_MESSAGES: Record<UploadProblem, string> = {
  type: "That file type isn't allowed. Use an image, PDF, PowerPoint, Word, text or HTML file.",
  size: "That file is too big. Images up to 5 MB, HTML up to 2 MB, PDF and slides up to 20 MB.",
  empty: "That file is empty.",
}

export function isImageMime(mime: string | null): boolean {
  return mime?.startsWith("image/") ?? false
}

export function formatBytes(size: number): string {
  if (size < 1024) return `${size} B`
  if (size < MB) return `${Math.round(size / 1024)} KB`
  return `${(size / MB).toFixed(1)} MB`
}

const UNSAFE_NAME_CHARS = /[^a-zA-Z0-9._-]+/g

export function toStorageName(fileName: string): string {
  const cleaned = fileName
    .replace(UNSAFE_NAME_CHARS, "-")
    .replace(/^-+|-+$/g, "")
  return cleaned.slice(-80) || "file"
}
