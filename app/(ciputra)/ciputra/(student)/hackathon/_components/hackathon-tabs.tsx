"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const TABS = [
  { href: "/hackathon", label: "Brief", isExact: true },
  { href: "/hackathon/files", label: "Files", isExact: false },
  { href: "/hackathon/submission", label: "Submit", isExact: false },
  { href: "/hackathon/vote", label: "Vote", isExact: false },
] as const

export function HackathonTabs() {
  const pathname = usePathname()
  return (
    <nav aria-label="Hackathon" className="-mx-4 mb-6 overflow-x-auto px-4">
      <div className="inline-flex gap-1 squircle-around-1 bg-muted p-1">
        {TABS.map(({ href, label, isExact }) => {
          const isActive = isExact
            ? pathname === href
            : pathname.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              aria-current={isActive ? "page" : undefined}
              className="squircle px-4 py-2 text-sm font-medium whitespace-nowrap text-muted-foreground transition-[color,background-color,box-shadow] duration-fast hover:text-foreground aria-[current=page]:bg-background aria-[current=page]:text-foreground aria-[current=page]:shadow-sm"
            >
              {label}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
