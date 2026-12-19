import { WorkCoverMedia } from "@/app/_components/work-cover-media"
import { cn } from "@/lib/utils"

import type { IslandWork } from "../../../_lib/island-work"

export function PreviewMedia({
  work,
  sizes,
  isStill = false,
  className,
}: {
  work: IslandWork
  sizes: string
  isStill?: boolean
  className?: string
}) {
  return (
    // plain radii, also on the video: a hardware-decoded video ignores a squircle clip and shows square corners
    <span
      className={cn(
        "relative block aspect-video shrink-0 overflow-hidden rounded-xl bg-muted [&_video]:rounded-xl",
        className
      )}
    >
      <WorkCoverMedia
        work={{
          title: work.title,
          coverPath: work.coverPath,
          coverVideoPath: isStill ? undefined : work.previewPath,
        }}
        sizes={sizes}
      />
    </span>
  )
}
