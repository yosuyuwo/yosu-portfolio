"use client"

import type { inferRouterOutputs } from "@trpc/server"
import { ExternalLink, FileDown } from "lucide-react"

import type { AppRouter } from "@/server/trpc/root"
import { BRIEF_FIELDS, SUBMISSION_COPY } from "@/lib/ciputra/submission-copy"
import { cn } from "@/lib/utils"

import { Mascot } from "../../../_components/mascot"
import { JudgeScorecard } from "./judge-scorecard"

export type SubmissionEntry =
  inferRouterOutputs<AppRouter>["ciputra"]["judging"]["submissions"][number]

function Detail({
  label,
  value,
  isLink = false,
}: {
  label: string
  value: string
  isLink?: boolean
}) {
  if (!value) return null
  return (
    <div>
      <dt className="text-xs font-medium text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 whitespace-pre-line">
        {isLink && value.startsWith("https://") ? (
          <a
            href={value}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 break-all text-brand hover:underline"
          >
            {value} <ExternalLink className="size-3 shrink-0" />
          </a>
        ) : (
          value
        )}
      </dd>
    </div>
  )
}

export function SubmissionCard({
  entry: { team, fields, files, myScore },
  className,
}: {
  entry: SubmissionEntry
  className?: string
}) {
  const copy = SUBMISSION_COPY
  return (
    <section className={cn("rounded-2xl border bg-card p-6", className)}>
      <header className="flex items-center gap-3">
        <Mascot mascot={team.mascot} className="size-12" />
        <div>
          <h2 className="font-serif text-2xl font-normal tracking-[-0.025em]">
            {fields?.companyName ?? "Not submitted yet"}
          </h2>
          <p className="text-sm text-muted-foreground">{team.name}</p>
        </div>
      </header>
      {fields && (
        <div className="mt-5 grid gap-6 md:grid-cols-2">
          <dl className="flex flex-col gap-3 text-sm">
            <Detail
              label={copy.fields.pricing.label}
              value={fields.pricing}
              isLink={copy.linkField === "pricing"}
            />
            {BRIEF_FIELDS.map((key) => (
              <Detail
                key={key}
                label={copy.fields[key].label}
                value={fields[key]}
              />
            ))}
            <Detail
              label={copy.fields.pitchScript.label}
              value={fields.pitchScript}
            />
          </dl>
          <div className="flex flex-col gap-4 text-sm">
            <div>
              <h3 className="text-xs font-medium text-muted-foreground">
                {copy.fields.bestPrompt.label}
              </h3>
              <p className="mt-1 rounded-lg bg-muted p-3 font-mono text-xs leading-relaxed whitespace-pre-line">
                {fields.bestPrompt || "Not filled in"}
              </p>
            </div>
            <JudgeScorecard key={team.id} teamId={team.id} saved={myScore} />
            <div>
              <h3 className="text-xs font-medium text-muted-foreground">
                AI chat links ({fields.shareLinks.length})
              </h3>
              <ol className="mt-1 flex flex-col gap-1">
                {fields.shareLinks.map((link) => (
                  <li key={link}>
                    <a
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 break-all text-brand hover:underline"
                    >
                      {link} <ExternalLink className="size-3 shrink-0" />
                    </a>
                  </li>
                ))}
              </ol>
            </div>
            {files.length > 0 && (
              <div>
                <h3 className="text-xs font-medium text-muted-foreground">
                  Team uploads
                </h3>
                <ul className="mt-1 flex flex-col gap-1">
                  {files.map((file) =>
                    file.url ? (
                      <li key={file.id}>
                        <a
                          href={file.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 hover:underline"
                        >
                          <FileDown className="size-3.5" /> {file.name}
                        </a>
                      </li>
                    ) : null
                  )}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
