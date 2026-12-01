"use client"

import { BookOpen, Download, Rocket } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { buttonVariants } from "@/components/ui/button"
import { HANDOUT_PATH } from "@/lib/ciputra/handout"
import { cn } from "@/lib/utils"

const NAV_ITEMS = [
  { href: "/material", label: "Material", icon: BookOpen },
  { href: "/hackathon", label: "Hackathon", icon: Rocket },
  { href: HANDOUT_PATH, label: "Handout", icon: Download },
] as const

function isActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`)
}

type Props = {
  variant: "top" | "bottom"
}

export function StudentNav({ variant }: Props) {
  const pathname = usePathname()
  const items = NAV_ITEMS

  if (variant === "top") {
    return (
      <nav aria-label="Sections" className="hidden items-center gap-1 md:flex">
        {items.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            aria-current={isActive(pathname, href) ? "page" : undefined}
            className={cn(
              buttonVariants({ variant: "ghost" }),
              "px-3 text-muted-foreground aria-[current=page]:bg-muted aria-[current=page]:text-foreground"
            )}
          >
            <Icon className="size-4" />
            {label}
          </Link>
        ))}
      </nav>
    )
  }

  return (
    <nav
      aria-label="Sections"
      data-bottom-nav
      className="fixed inset-x-0 bottom-0 z-30 border-t bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-3">
        {items.map(({ href, label, icon: Icon }) => {
          const active = isActive(pathname, href)
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "tap-scale flex h-16 flex-col items-center justify-center gap-1 text-xs font-medium text-muted-foreground transition-colors duration-fast",
                active && "text-brand"
              )}
            >
              <span className="flex h-8 items-center justify-center">
                <Icon className="size-5" />
              </span>
              {label}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
