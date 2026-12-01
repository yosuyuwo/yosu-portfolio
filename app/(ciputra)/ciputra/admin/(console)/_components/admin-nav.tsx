"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { JUDGING_PATH, PRESENTER_HOME_PATH } from "@/lib/ciputra/presenter"

const page = (slug: string, label: string) => {
  const href = `${PRESENTER_HOME_PATH}/${slug}`
  return { href, label, matches: [href] }
}

const NAV_ITEMS = [
  {
    href: PRESENTER_HOME_PATH,
    label: "Slides",
    matches: [PRESENTER_HOME_PATH],
  },
  page("join", "Join"),
  page("pitch", "Pitch"),
  page("results", "Results"),
  { href: JUDGING_PATH, label: "Submissions", matches: [JUDGING_PATH] },
] as const

const JUDGE_NAV_ITEMS = [
  { href: JUDGING_PATH, label: "Submissions", matches: [JUDGING_PATH] },
] as const

export function AdminNav({ isAdmin }: { isAdmin: boolean }) {
  const pathname = usePathname()
  const items = isAdmin ? NAV_ITEMS : JUDGE_NAV_ITEMS
  return (
    <nav aria-label="Admin" className="flex items-center gap-1">
      {items.map(({ href, label, matches }) => (
        <Link
          key={href}
          href={href}
          aria-current={
            (matches as readonly string[]).includes(pathname)
              ? "page"
              : undefined
          }
          className="flex h-9 items-center squircle px-4 text-sm font-medium text-muted-foreground transition-[color,background-color] duration-fast hover:bg-muted hover:text-foreground aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground"
        >
          {label}
        </Link>
      ))}
    </nav>
  )
}
