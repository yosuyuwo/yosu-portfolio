"use client"

import { useQuery } from "@tanstack/react-query"

import { Skeleton } from "@/components/ui/skeleton"
import { useTRPC } from "@/lib/trpc/client"

import { StudentPageCard } from "./student-page-card"

export function StudentPageList() {
  const trpc = useTRPC()
  const pages = useQuery(trpc.ciputra.studentPage.list.queryOptions())

  if (pages.isPending) return <Skeleton className="h-96 w-full rounded-2xl" />
  if (!pages.data) {
    return (
      <p role="alert">We couldn&apos;t load the pages. Refresh to retry.</p>
    )
  }
  if (pages.data.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        No pages yet. Students send them from Submit.
      </p>
    )
  }

  return (
    <ul className="flex flex-col gap-6">
      {pages.data.map((entry) => (
        <li key={entry.id}>
          <StudentPageCard entry={entry} />
        </li>
      ))}
    </ul>
  )
}
