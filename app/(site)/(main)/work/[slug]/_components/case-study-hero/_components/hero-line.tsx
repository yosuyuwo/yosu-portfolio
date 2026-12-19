import { CONTENT_COLUMN } from "@/app/_lib/page-grid"
import { cn } from "@/lib/utils"

// the hero's one line about what I did, held at its foot outside the parallax layer
export function PlainHeroLine({ contribution }: { contribution: string }) {
  return (
    <p
      className={cn(
        CONTENT_COLUMN,
        "absolute inset-x-0 bottom-6 text-base leading-relaxed text-[var(--hero-fg)] md:bottom-8 md:text-lg"
      )}
    >
      <span className="block max-w-[46ch]">{contribution}</span>
    </p>
  )
}
