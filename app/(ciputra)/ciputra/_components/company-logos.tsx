import type { CSSProperties } from "react"

import { FadeInImage } from "@/app/_components/fade-in-image"

import type { CompanyLogo } from "@/lib/ciputra/deck"
import { cn } from "@/lib/utils"

type Props = {
  items: readonly CompanyLogo[]
  isStage?: boolean
}

const SIZES = {
  page: {
    grid: "grid-cols-2 gap-3 md:grid-cols-[repeat(var(--cols),minmax(0,1fr))]",
    card: "gap-3 border-t border-foreground/20 pt-3",
    mark: "h-10",
    wordmark: "text-2xl",
    name: "text-base font-semibold",
    meta: "text-sm",
    footer: "border-t-0 pt-0",
  },
  stage: {
    grid: "grid-cols-1 gap-y-[1.6cqw]",
    card: "flex-row items-center gap-[1.2cqw]",
    mark: "h-[2.8cqw] w-[2.8cqw] shrink-0",
    wordmark: "text-[2.2cqw]",
    name: "text-[1.4cqw] font-semibold",
    meta: "text-[1.15cqw] leading-snug",
    footer: "flex min-w-0 items-baseline gap-[1cqw] border-t-0 pt-0",
  },
} as const

export function CompanyLogos({ items, isStage = false }: Props) {
  const size = SIZES[isStage ? "stage" : "page"]
  return (
    <ul
      className={cn("grid", size.grid)}
      style={{ "--cols": items.length } as CSSProperties}
    >
      {items.map((item) => (
        <li key={item.name} className={cn("flex flex-col", size.card)}>
          <div className={cn("relative flex items-center", size.mark)}>
            {item.logo ? (
              <>
                <FadeInImage
                  src={item.logo.light}
                  alt={item.name}
                  width={item.logo.width}
                  height={item.logo.height}
                  unoptimized
                  skeletonClassName="squircle dark:hidden [&>svg]:hidden"
                  className="h-full w-auto max-w-full object-contain object-left dark:hidden"
                />
                <FadeInImage
                  src={item.logo.dark}
                  alt={item.name}
                  width={item.logo.width}
                  height={item.logo.height}
                  unoptimized
                  skeletonClassName="hidden squircle dark:flex [&>svg]:hidden"
                  className="hidden h-full w-auto max-w-full object-contain object-left dark:block"
                />
              </>
            ) : (
              <span
                className={cn(
                  "leading-none font-semibold tracking-[-0.045em]",
                  size.wordmark
                )}
              >
                {item.name}
              </span>
            )}
          </div>
          <div className={cn("border-t", size.footer)}>
            <p className={cn("font-medium", size.name)}>{item.name}</p>
            <p className={cn("text-muted-foreground", size.meta)}>
              {item.period ? `${item.role} · ${item.period}` : item.role}
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}
