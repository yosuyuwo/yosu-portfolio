import type { WorkItem } from "@/app/_lib/work-item"

export function workYear(work: WorkItem): number {
  return work.year ?? new Date(work.publishedAt).getFullYear()
}
