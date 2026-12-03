"use client"

import { useQuery } from "@tanstack/react-query"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

import { useTRPC } from "@/lib/trpc/client"

import { Mascot } from "../../../_components/mascot"
import { StudentAvatar } from "../../../_components/student-avatar"
import { BRIEF_COPY } from "../_lib/brief-copy"
import { PageHeader } from "@/app/(ciputra)/ciputra/_components/page-header"

export function Brief() {
  const trpc = useTRPC()
  const me = useQuery(trpc.ciputra.session.me.queryOptions())
  const brief = BRIEF_COPY

  return (
    <div className="grid gap-6 md:grid-cols-[1fr_18rem] lg:grid-cols-[1fr_24rem] lg:gap-12">
      <section className="flex flex-col gap-6">
        <PageHeader title={brief.title} description={brief.description} />
        <ol className="flex flex-col gap-3">
          {brief.steps.map((step, index) => (
            <li
              key={step.title}
              className="flex gap-4 rounded-xl border bg-card p-4"
            >
              <span className="flex size-8 shrink-0 items-center justify-center squircle bg-brand/15 text-sm font-semibold">
                {index + 1}
              </span>
              <div>
                <p className="font-medium">{step.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {step.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <div className="flex flex-col gap-3">
          <h2 className="font-serif text-xl font-normal tracking-[-0.025em]">
            Business ideas
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {brief.ideas.map((card) => (
              <li key={card.title} className="rounded-xl border bg-card p-4">
                <p className="font-medium">{card.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {card.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <Link
          href="/files"
          className="inline-flex items-center gap-2 self-start text-sm font-medium text-brand underline-offset-4 hover:underline"
        >
          Start a note in Files <ArrowRight className="size-4" />
        </Link>
      </section>

      <aside className="flex flex-col gap-4 md:sticky md:top-20 md:self-start">
        {me.data && (
          <div className="rounded-2xl border bg-card p-5">
            <div className="flex items-center gap-3">
              <Mascot mascot={me.data.team.mascot} className="size-12" />
              <p className="font-serif text-2xl font-normal tracking-[-0.025em]">
                {me.data.team.name}
              </p>
            </div>
            <ul className="mt-4 flex flex-col gap-2">
              {me.data.teammates.map((mate) => (
                <li key={mate.id} className="flex items-center gap-2 text-sm">
                  <StudentAvatar
                    name={mate.name}
                    color={mate.color}
                    className="size-7 text-[11px]"
                  />
                  {mate.name}
                  {mate.id === me.data?.id && (
                    <span className="text-muted-foreground">(you)</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </aside>
    </div>
  )
}
