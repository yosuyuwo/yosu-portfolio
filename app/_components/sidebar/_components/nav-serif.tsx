import { TransitionLink } from "@/app/_components/transition-link"
import { NAV_ITEMS, navHref, type NavSectionId } from "@/app/_lib/nav"
import type { WorkLink } from "@/app/_lib/work-link"
import { cn } from "@/lib/utils"

import { WorkList } from "./work-list"

const LAYER_CLASS =
  "absolute inset-y-0 left-0 flex origin-left items-center font-serif font-normal whitespace-nowrap transition-[opacity,translate,scale,filter,color] duration-slow ease-out-expo"

export function NavSerif({
  active,
  isHome,
  works,
  currentSlug,
}: {
  active: NavSectionId
  isHome: boolean
  works: readonly WorkLink[]
  currentSlug: string | null
}) {
  return (
    <ul className="flex flex-col">
      {NAV_ITEMS.map((item) => {
        const isActive = item.id === active
        return (
          <li key={item.id} data-enter>
            <TransitionLink
              href={navHref(item.id, isHome)}
              aria-current={isActive ? "location" : undefined}
              className="group relative block h-9 focus-visible:outline-none"
            >
              <span
                className={cn(
                  LAYER_CLASS,
                  "text-base leading-none tracking-[-0.01em] text-muted-foreground group-hover:text-foreground group-focus-visible:text-foreground",
                  isActive
                    ? "translate-y-1 opacity-0 blur-[2px]"
                    : "translate-y-0 opacity-100 blur-none group-hover:translate-x-1"
                )}
              >
                {item.label}
              </span>
              <span
                aria-hidden
                className={cn(
                  LAYER_CLASS,
                  "text-[1.375rem] leading-none tracking-[-0.025em] text-brand italic",
                  isActive
                    ? "translate-y-0 scale-100 opacity-100 blur-none"
                    : "translate-y-1 scale-75 opacity-0 blur-[2px]"
                )}
              >
                {item.label}
              </span>
            </TransitionLink>
            {item.id === "work" ? (
              <WorkList works={works} currentSlug={currentSlug} />
            ) : null}
          </li>
        )
      })}
    </ul>
  )
}
