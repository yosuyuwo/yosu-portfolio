import type { WorkItem } from "@/app/_lib/work-item"

import { StackStrip } from "../../../(chrome)/work/[slug]/_components/case-study-hero/_components/stack-strip"
import { workMeta } from "../../_lib/work-meta"

export function DetailStrip({ work }: { work: WorkItem }) {
  return (
    <StackStrip
      work={work}
      action={
        <span className="shrink-0 text-sm text-muted-foreground max-md:hidden">
          {workMeta(work)}
        </span>
      }
    />
  )
}
