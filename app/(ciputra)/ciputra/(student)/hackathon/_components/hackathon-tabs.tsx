"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"

const BRIEF = { href: "/hackathon", label: "Brief", isExact: true }
const STUDENT_TABS = [
  BRIEF,
  { href: "/hackathon/files", label: "Files", isExact: false },
  { href: "/hackathon/submission", label: "Submit", isExact: false },
] as const
const JUDGE_TABS = [
  BRIEF,
  { href: "/hackathon/vote", label: "Vote", isExact: false },
] as const

export function HackathonTabs({ isJudge }: { isJudge: boolean }) {
  const pathname = usePathname()
  const tabs = isJudge ? JUDGE_TABS : STUDENT_TABS
  return (
    <nav
      aria-label="Hackathon"
      className="sticky top-[var(--student-header,3.5rem)] z-20 -mx-4 -mt-6 mb-6 bg-background/90 px-4 py-3 backdrop-blur md:-mx-8 md:px-8"
    >
      <div className="flex w-full gap-1 squircle-around-1 bg-muted p-1 md:inline-flex md:w-auto">
        {tabs.map(({ href, label, isExact }) => {
          const isActive = isExact
            ? pathname === href
            : pathname.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex-1 squircle px-4 py-2 text-center text-sm font-medium whitespace-nowrap text-muted-foreground transition-[color,background-color,box-shadow] duration-fast hover:text-foreground md:flex-none",
                "aria-[current=page]:bg-background aria-[current=page]:text-foreground aria-[current=page]:shadow-sm"
              )}
            >
              {label}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
