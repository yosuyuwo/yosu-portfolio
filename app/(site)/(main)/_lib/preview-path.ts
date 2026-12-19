// small enough to serve from the site itself, so a glance doesn't pull the full cover video
export function previewPath(slug: string): string {
  return `/works/${slug}/preview.webm`
}
