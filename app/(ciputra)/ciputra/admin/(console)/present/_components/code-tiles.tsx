import { cn } from "@/lib/utils"

type Props = {
  code: string
  className?: string
}

export function CodeTiles({ code, className }: Props) {
  return (
    <span className={cn("inline-flex gap-[0.12em] align-middle", className)}>
      <span className="sr-only">{code}</span>
      {Array.from(code, (char, position) => (
        <span
          key={`${char}-${position}`}
          aria-hidden
          className="flex h-[1.4em] w-[1.05em] items-center justify-center rounded-[0.2em] bg-foreground font-mono leading-none font-semibold text-background shadow-[inset_0_-0.06em_0_oklch(0_0_0/0.35)] supports-[corner-shape:squircle]:rounded-[0.34em] supports-[corner-shape:squircle]:[corner-shape:squircle]"
        >
          {char}
        </span>
      ))}
    </span>
  )
}
