import { initials } from "@/lib/ciputra/identity"
import { cn } from "@/lib/utils"

type Props = {
  name: string
  color: string
  className?: string
}

export function StudentAvatar({ name, color, className }: Props) {
  return (
    <span
      title={name}
      aria-label={name}
      style={{ backgroundColor: color }}
      className={cn(
        "inline-flex size-8 shrink-0 items-center justify-center squircle text-xs font-semibold text-white ring-2 ring-background",
        className
      )}
    >
      {initials(name)}
    </span>
  )
}
