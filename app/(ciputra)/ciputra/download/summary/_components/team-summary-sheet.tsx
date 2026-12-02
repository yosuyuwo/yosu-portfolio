import type { SubmissionFields } from "@/lib/ciputra/schemas"
import type { SubmissionCopy } from "@/lib/ciputra/submission-copy"
import type { SummaryFile, TeamSummary } from "@/server/ciputra/team-summary"

import { Mascot } from "../../../_components/mascot"

type TextField = keyof Pick<
  SubmissionFields,
  | "problem"
  | "targetCountry"
  | "differentiator"
  | "facts"
  | "feel"
  | "pricing"
  | "pitchScript"
  | "bestPrompt"
>

const TEXT_FIELDS: readonly TextField[] = [
  "pricing",
  "problem",
  "targetCountry",
  "differentiator",
  "facts",
  "feel",
  "pitchScript",
  "bestPrompt",
]

function isImage(file: SummaryFile | undefined): file is SummaryFile & {
  url: string
} {
  return Boolean(file?.url && file.mime?.startsWith("image/"))
}

function SectionTitle({ children }: { children: string }) {
  return (
    <h2 className="font-serif text-2xl font-normal tracking-[-0.025em]">
      {children}
    </h2>
  )
}

export function TeamSummarySheet({
  summary,
  copy,
}: {
  summary: TeamSummary
  copy: SubmissionCopy
}) {
  const { team, members, fields, files, notes } = summary
  const byId = new Map(files.map((file) => [file.id, file]))
  const logo = fields?.logoFileId ? byId.get(fields.logoFileId) : undefined
  const board = fields?.posterFileId ? byId.get(fields.posterFileId) : undefined
  const shown = new Set([logo?.id, board?.id])
  const otherFiles = files.filter((file) => !shown.has(file.id))

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-6 py-10 print:max-w-none print:p-0">
      <header className="flex items-center gap-4">
        {isImage(logo) ? (
          // eslint-disable-next-line @next/next/no-img-element -- signed storage URL, short-lived
          <img
            src={logo.url}
            alt={`${fields?.companyName ?? team.name} logo`}
            className="size-20 squircle-lg object-contain"
          />
        ) : (
          <Mascot mascot={team.mascot} className="size-20" />
        )}
        <div>
          <h1 className="font-serif text-5xl font-normal tracking-[-0.03em]">
            {fields?.companyName || team.name}
          </h1>
          <p className="mt-1 text-muted-foreground">
            {team.name} · {members.join(", ") || "No members"}
          </p>
        </div>
      </header>

      {!fields && (
        <p className="squircle-lg bg-muted/60 p-5 text-muted-foreground">
          This team didn&apos;t submit anything yet.
        </p>
      )}

      {fields &&
        TEXT_FIELDS.map((key) =>
          fields[key].trim() ? (
            <section
              key={key}
              className="flex break-inside-avoid flex-col gap-2"
            >
              <SectionTitle>{copy.fields[key].label}</SectionTitle>
              <p className="leading-relaxed whitespace-pre-line">
                {fields[key]}
              </p>
            </section>
          ) : null
        )}

      {isImage(board) && (
        <section className="flex break-inside-avoid flex-col gap-3">
          <SectionTitle>{copy.files.posterFileId.label}</SectionTitle>
          {/* eslint-disable-next-line @next/next/no-img-element -- signed storage URL, short-lived */}
          <img
            src={board.url}
            alt={copy.files.posterFileId.label}
            className="w-full squircle-lg border"
          />
        </section>
      )}

      {fields && fields.shareLinks.length > 0 && (
        <section className="flex break-inside-avoid flex-col gap-2">
          <SectionTitle>AI chat links</SectionTitle>
          <ol className="flex list-decimal flex-col gap-1 pl-5 text-sm">
            {fields.shareLinks.map((link) => (
              <li key={link} className="break-all">
                {link}
              </li>
            ))}
          </ol>
        </section>
      )}

      {otherFiles.length > 0 && (
        <section className="flex break-inside-avoid flex-col gap-2">
          <SectionTitle>Uploaded files</SectionTitle>
          <ul className="flex flex-col gap-1 text-sm">
            {otherFiles.map((file) => (
              <li key={file.id}>{file.name}</li>
            ))}
          </ul>
        </section>
      )}

      {notes.length > 0 && (
        <section className="flex break-before-page flex-col gap-4">
          <SectionTitle>Team notes</SectionTitle>
          {notes.map((note) => (
            <article key={note.id} className="flex flex-col gap-1">
              <h3 className="font-semibold">{note.name}</h3>
              <p className="text-sm leading-relaxed whitespace-pre-line">
                {note.body}
              </p>
            </article>
          ))}
        </section>
      )}
    </main>
  )
}
