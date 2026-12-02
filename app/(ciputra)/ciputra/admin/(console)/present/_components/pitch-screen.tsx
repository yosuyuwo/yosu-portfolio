"use client"

import NumberFlow from "@number-flow/react"
import { useQuery } from "@tanstack/react-query"

import { BRIEF_FIELDS, SUBMISSION_COPY } from "@/lib/ciputra/submission-copy"
import { useTRPC } from "@/lib/trpc/client"
import { cn } from "@/lib/utils"

import { Mascot } from "../../../../_components/mascot"
import { StageFrame, STAGE_DISPLAY } from "../../../../_components/stage-frame"
import { LIVE_QUERY_OPTIONS } from "../../../../_lib/live-query"

type Props = {
  pitchingTeamId: string | null
}

function JudgeProgress() {
  const trpc = useTRPC()
  const progress = useQuery({
    ...trpc.ciputra.presenter.voteProgress.queryOptions(),
    ...LIVE_QUERY_OPTIONS,
  })
  const voted = progress.data?.voted ?? 0
  const eligible = progress.data?.eligible ?? 0
  const share = eligible > 0 ? voted / eligible : 0

  return (
    <div className="flex flex-col gap-[0.8cqw]">
      <p className="text-[1.2cqw] font-medium tabular-nums">
        Pitching now · <NumberFlow value={voted} /> of {eligible} judges scored
      </p>
      <span className="relative h-[0.3cqw] bg-foreground/15">
        <span
          className="absolute inset-0 origin-left bg-primary transition-transform duration-slow ease-out-expo"
          style={{ transform: `scaleX(${share})` }}
        />
      </span>
    </div>
  )
}

export function PitchScreen({ pitchingTeamId }: Props) {
  const trpc = useTRPC()
  const submissions = useQuery({
    ...trpc.ciputra.judging.submissions.queryOptions(),
    ...LIVE_QUERY_OPTIONS,
  })
  const entry = submissions.data?.find(
    (item) => item.team.id === pitchingTeamId
  )

  if (!entry) {
    return (
      <StageFrame tone="brand" meta="Pitch">
        <h1
          className={cn(
            STAGE_DISPLAY,
            "mt-auto max-w-[70cqw] text-[8cqw] leading-[0.9]"
          )}
        >
          Pitching starts soon
        </h1>
      </StageFrame>
    )
  }

  const { team, fields, files } = entry
  const screenshot = files.find(
    (file) =>
      file.id === fields?.logoFileId &&
      file.url &&
      file.mime?.startsWith("image/")
  )

  return (
    <StageFrame tone="brand" meta="Pitch">
      <div className="flex min-h-0 flex-1 gap-[4cqw]">
        <div className="flex min-w-0 flex-1 flex-col gap-[2.4cqw]">
          <div className="flex items-center gap-[2cqw]">
            <Mascot mascot={team.mascot} className="size-[7cqw] shrink-0" />
            <div className="min-w-0">
              <h1
                className={cn(
                  STAGE_DISPLAY,
                  "truncate text-[5cqw] leading-[0.95]"
                )}
              >
                {fields?.companyName || team.name}
              </h1>
              {fields?.companyName && (
                <p className="mt-[0.5cqw] text-[1.5cqw] text-muted-foreground">
                  {team.name}
                </p>
              )}
            </div>
          </div>
          {fields ? (
            <dl className="grid min-h-0 flex-1 grid-cols-2 content-start gap-x-[3cqw] gap-y-[1.8cqw]">
              {BRIEF_FIELDS.map((key) => (
                <div key={key} className={cn(key === "facts" && "col-span-2")}>
                  <dt className="text-[1.1cqw] font-semibold text-muted-foreground">
                    {SUBMISSION_COPY.fields[key].label}
                  </dt>
                  <dd className="mt-[0.3cqw] line-clamp-3 text-[1.45cqw] leading-snug">
                    {fields[key]}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="flex-1 text-[1.8cqw] text-muted-foreground">
              This team hasn&apos;t submitted yet.
            </p>
          )}
          <JudgeProgress />
        </div>
        {screenshot?.url && (
          // eslint-disable-next-line @next/next/no-img-element -- signed storage URL, short-lived
          <img
            src={screenshot.url}
            alt={`${fields?.companyName || team.name} landing page`}
            className="h-full w-auto max-w-[32cqw] shrink-0 squircle-lg border object-cover object-top shadow-lg"
          />
        )}
      </div>
    </StageFrame>
  )
}
