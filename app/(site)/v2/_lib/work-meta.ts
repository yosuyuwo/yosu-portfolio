import type { WorkItem } from "@/app/_lib/work-item"
import { workYear } from "@/app/_lib/work-year"

export function workMeta(work: WorkItem): string {
  return [work.role, workYear(work)].filter(Boolean).join(", ")
}
