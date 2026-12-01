"use client"

import { useQuery } from "@tanstack/react-query"
import { formatDistanceToNowStrict } from "date-fns"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { useTRPC } from "@/lib/trpc/client"

import { StudentAvatar } from "../../../../_components/student-avatar"
import { PageHeader } from "@/app/(ciputra)/ciputra/_components/page-header"
import { SubmissionForm } from "./submission-form"

export function SubmissionDesk() {
  const trpc = useTRPC()
  const submission = useQuery(trpc.ciputra.submission.get.queryOptions())
  const files = useQuery(trpc.ciputra.files.list.queryOptions())
  const me = useQuery(trpc.ciputra.session.me.queryOptions())
  const [loadedAt, setLoadedAt] = useState<string | null | undefined>(undefined)

  if (submission.isPending || files.isPending || me.isPending) {
    return <SubmissionDeskSkeleton />
  }
  if (!submission.data || !files.data) {
    return (
      <p role="alert">
        We couldn&apos;t load your submission. Pull down to refresh.
      </p>
    )
  }

  const data = submission.data
  // see docs/adr/0004-ciputra-version-checked-saves.md
  if (loadedAt === undefined) setLoadedAt(data.updatedAt)
  const formVersion = loadedAt === undefined ? data.updatedAt : loadedAt
  const editor = data.updatedBy
    ? me.data?.teammates.find((mate) => mate.id === data.updatedBy)
    : undefined
  const hasNewerVersion =
    data.updatedAt !== formVersion && data.updatedBy !== me.data?.id
  const uploads = files.data.files
    .filter((file) => file.kind === "upload")
    .map((file) => ({ id: file.id, name: file.name, mime: file.mime }))

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Submission"
        description={
          data.updatedAt && editor ? (
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <StudentAvatar
                name={editor.name}
                color={editor.color}
                className="size-5 text-[9px]"
              />
              Saved by {editor.id === me.data?.id ? "you" : editor.name}{" "}
              {formatDistanceToNowStrict(new Date(data.updatedAt), {
                addSuffix: true,
              })}
            </p>
          ) : (
            <p className="text-sm text-muted-foreground">
              Nothing saved yet. Save early, you can keep editing.
            </p>
          )
        }
      />
      {hasNewerVersion && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-brand/10 p-3 text-sm">
          <span>{editor?.name ?? "A teammate"} saved a newer version.</span>
          <Button
            type="button"
            size="sm"
            onClick={() => setLoadedAt(data.updatedAt)}
          >
            Load it
          </Button>
        </div>
      )}
      <SubmissionForm
        key={formVersion ?? "new"}
        initial={data.fields}
        uploads={uploads}
        isOpen={data.isOpen}
      />
    </div>
  )
}

export function SubmissionDeskSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-busy>
      <Skeleton className="h-10 w-1/2" />
      <Skeleton className="h-64 w-full rounded-xl" />
    </div>
  )
}
