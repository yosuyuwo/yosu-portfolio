import { V2_PATH } from "@/app/_lib/nav"

export function v2WorkPath(slug: string): string {
  return `${V2_PATH}/work/${slug}`
}

// the deck opens on the work whose hash it gets
export function v2HomePath(slug: string): string {
  return `${V2_PATH}#${slug}`
}
