"use client"

import { useQuery } from "@tanstack/react-query"
import type { inferRouterOutputs } from "@trpc/server"
import { formatDistanceToNowStrict } from "date-fns"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { STUDENT_PAGE_SANDBOX } from "@/lib/ciputra/student-page"
import { useTRPC } from "@/lib/trpc/client"
import type { AppRouter } from "@/server/trpc/root"

type StudentPageEntry =
  inferRouterOutputs<AppRouter>["ciputra"]["studentPage"]["list"][number]

function Feedback({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-medium text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 whitespace-pre-line">
        {value || <span className="text-muted-foreground">No answer</span>}
      </dd>
    </div>
  )
}

function Preview({ id }: { id: string }) {
  const trpc = useTRPC()
  const html = useQuery(trpc.ciputra.studentPage.html.queryOptions({ id }))
  if (html.isPending) {
    return <p className="text-sm text-muted-foreground">Loading preview…</p>
  }
  if (html.data === undefined) {
    return <p role="alert">We couldn&apos;t load this page.</p>
  }
  return (
    <iframe
      title="Preview of the student's page"
      sandbox={STUDENT_PAGE_SANDBOX}
      referrerPolicy="no-referrer"
      srcDoc={html.data}
      className="h-[36rem] w-full squircle border bg-white"
    />
  )
}

export function StudentPageCard({ entry }: { entry: StudentPageEntry }) {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)

  return (
    <section className="flex flex-col gap-5 rounded-2xl border bg-card p-6">
      <header>
        <h2 className="font-serif text-2xl font-normal tracking-[-0.025em]">
          {entry.companyName ?? entry.name}
        </h2>
        <p className="text-sm text-muted-foreground">
          {entry.companyName ? `${entry.name} · ` : "Feedback only · "}saved{" "}
          {formatDistanceToNowStrict(new Date(entry.updatedAt), {
            addSuffix: true,
          })}
        </p>
        {entry.slug && (
          <p className="mt-1 text-sm">
            <span className="font-mono">.../{entry.slug}</span>
            <span
              className={
                entry.showOnBlog ? "text-brand" : "text-muted-foreground"
              }
            >
              {" "}
              · {entry.showOnBlog ? "OK to show on the blog" : "Keep private"}
            </span>
          </p>
        )}
      </header>

      <dl className="grid gap-4 text-sm md:grid-cols-2">
        <Feedback
          label="How fun was it?"
          value={entry.funRating ? `${entry.funRating} / 5` : ""}
        />
        <Feedback label="Most fun part" value={entry.fun} />
        <Feedback label="What dragged" value={entry.dragged} />
        <Feedback label="What was missing" value={entry.missing} />
      </dl>

      {entry.slug && (
        <div className="flex flex-col gap-3">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="self-start"
            aria-expanded={isPreviewOpen}
            onClick={() => setIsPreviewOpen((isOpen) => !isOpen)}
          >
            {isPreviewOpen ? "Hide page" : "Preview page"}
          </Button>
          {isPreviewOpen && <Preview id={entry.id} />}
        </div>
      )}
    </section>
  )
}
