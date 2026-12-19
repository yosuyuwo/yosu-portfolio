import { cn } from "@/lib/utils"

export function SectionLabel({
  label,
  className,
}: {
  label: string
  className?: string
}) {
  return (
    <p
      className={cn(
        "font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase",
        className
      )}
    >
      {label}
    </p>
  )
}
