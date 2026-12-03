"use client"

import { useQuery } from "@tanstack/react-query"
import { formatDistanceToNowStrict } from "date-fns"

import { Skeleton } from "@/components/ui/skeleton"
import { isHtmlFile } from "@/lib/ciputra/student-page"
import { useTRPC } from "@/lib/trpc/client"

import { PageHeader } from "@/app/(ciputra)/ciputra/_components/page-header"
import { PageForm } from "./page-form"

export function PageDesk() {
  const trpc = useTRPC()
  const mine = useQuery(trpc.ciputra.studentPage.mine.queryOptions())
  const files = useQuery(trpc.ciputra.files.list.queryOptions())

  if (mine.isPending || files.isPending) return <PageDeskSkeleton />
  if (!mine.data) {
    return (
      <p role="alert">We couldn&apos;t load your page. Pull down to refresh.</p>
    )
  }

  const { fields, defaultName, updatedAt } = mine.data
  const htmlFiles = (files.data?.files ?? [])
    .filter((file) => file.kind === "upload" && isHtmlFile(file))
    .map((file) => ({ id: file.id, name: file.name }))

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Submit"
        description={
          <p>
            {updatedAt
              ? `Saved ${formatDistanceToNowStrict(new Date(updatedAt), { addSuffix: true })}. You can save again any time.`
              : "Tell Yosua how the class went, and send the page you built if you like."}
          </p>
        }
      />
      <PageForm
        initial={
          fields ?? {
            name: defaultName,
            companyName: "",
            html: "",
            showOnBlog: false,
            funRating: null,
            fun: "",
            dragged: "",
            missing: "",
          }
        }
        htmlFiles={htmlFiles}
      />
    </div>
  )
}

export function PageDeskSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-busy>
      <Skeleton className="h-10 w-1/2" />
      <Skeleton className="h-64 w-full rounded-xl" />
    </div>
  )
}
