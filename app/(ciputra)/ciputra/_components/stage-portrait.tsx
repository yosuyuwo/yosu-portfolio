import { FadeInImage } from "@/app/_components/fade-in-image"
import type { SlideBlock } from "@/lib/ciputra/deck"
import { cn } from "@/lib/utils"

type Props = {
  block: Extract<SlideBlock, { kind: "portrait" }>
  className?: string
}

export function StagePortrait({ block, className }: Props) {
  return (
    <div className={cn("relative", className)}>
      <span
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-[64%] bg-brand"
      />
      <FadeInImage
        src={block.src}
        alt={block.alt}
        width={block.width}
        height={block.height}
        priority
        sizes="40vw"
        className="absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 object-contain object-bottom grayscale"
      />
    </div>
  )
}
