import { Radio } from "lucide-react"

import type { StudentSlide } from "@/lib/ciputra/deck"

export function slideTitle(slide: StudentSlide | undefined): string {
  return slide?.status === "open" ? slide.title : "Not open yet"
}

export function LiveTag() {
  return (
    <span className="inline-flex shrink-0 items-center gap-1 squircle bg-live px-2 py-0.5 text-xs font-semibold text-white">
      <Radio className="size-3" /> Live
    </span>
  )
}
