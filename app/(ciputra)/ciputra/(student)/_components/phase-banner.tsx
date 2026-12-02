"use client"

import { useQuery } from "@tanstack/react-query"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import type { ReactNode } from "react"

import { useTRPC } from "@/lib/trpc/client"

import { LIVE_QUERY_OPTIONS } from "../../_lib/live-query"

export function PhaseBanner({ isJudge }: { isJudge: boolean }) {
  const trpc = useTRPC()
  const pathname = usePathname()
  const state = useQuery({
    ...trpc.ciputra.session.state.queryOptions(),
    ...LIVE_QUERY_OPTIONS,
  })
  const data = state.data
  if (!data) return null

  if (
    isJudge &&
    data.phase === "pitching" &&
    data.pitchingTeam &&
    pathname !== "/hackathon/vote"
  ) {
    return (
      <Banner href="/hackathon/vote">
        {data.pitchingTeam.name} is pitching. Score them now
      </Banner>
    )
  }
  if (data.phase === "reveal" && data.isRevealed && pathname !== "/results") {
    return <Banner href="/results">The results are in</Banner>
  }
  return null
}

function Banner({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="flex items-center justify-center gap-2 bg-hire px-4 py-2.5 text-sm font-semibold text-background"
    >
      {children} <ArrowRight className="size-4" />
    </Link>
  )
}
