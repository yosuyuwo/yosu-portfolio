"use client"

import { useQuery } from "@tanstack/react-query"
import { useEffect, useState } from "react"

import { useTRPC } from "@/lib/trpc/client"
import { cn } from "@/lib/utils"

import { Mascot } from "../../../../_components/mascot"
import { StageFrame, STAGE_DISPLAY } from "../../../../_components/stage-frame"
import { LIVE_QUERY_OPTIONS } from "../../../../_lib/live-query"
import { useViewFlip } from "../_hooks/use-view-flip"
import { CodeTiles } from "./code-tiles"

export type JoinView = "join" | "teams"

type Props = {
  view: JoinView
  siteHost: string
  sessionCode: string | null
}

export function JoinScreen({ view, siteHost, sessionCode }: Props) {
  const trpc = useTRPC()
  const teams = useQuery({
    ...trpc.ciputra.teams.list.queryOptions(),
    ...LIVE_QUERY_OPTIONS,
  })
  const [settledView, setSettledView] = useState(view)
  if (view === "teams" && settledView !== "teams") setSettledView("teams")
  const shownView = view === "teams" ? "teams" : settledView
  const { scopeRef, leave } = useViewFlip(shownView)

  useEffect(() => {
    // the team cards fade out before the layout flips back to the join screen
    if (view === "join" && settledView === "teams")
      leave(() => setSettledView("join"))
  }, [view, settledView, leave])

  const isJoin = shownView === "join"
  const teamList = teams.data ?? []

  return (
    <StageFrame tone="paper" meta={isJoin ? "Join" : "Teams"}>
      <div
        ref={scopeRef}
        className={cn(
          "flex min-h-0 flex-1 flex-col gap-[3.6cqw]",
          isJoin && "items-center justify-center text-center"
        )}
      >
        <header
          className={cn(
            "flex gap-[1.4cqw]",
            isJoin
              ? "flex-col items-center gap-[3cqw]"
              : "flex-wrap items-end justify-between"
          )}
        >
          <h1
            data-flip-id="title"
            className={cn(
              STAGE_DISPLAY,
              isJoin
                ? "text-[9cqw] leading-[0.9]"
                : "text-[4.6cqw] leading-[0.95]"
            )}
          >
            Join your team
          </h1>
          <p
            data-flip-id="instructions"
            className={cn(
              "font-medium",
              isJoin ? "text-[2.4cqw] leading-normal" : "text-[1.4cqw]"
            )}
          >
            Open{" "}
            <span className="squircle bg-brand/15 px-[0.5em] py-[0.15em] font-semibold">
              {siteHost}
            </span>
            {sessionCode && (
              <>
                {" "}
                with code{" "}
                <CodeTiles
                  code={sessionCode}
                  className={cn(
                    "mx-[0.2em]",
                    isJoin && "mx-[0.3em] text-[1.6em]"
                  )}
                />
              </>
            )}
          </p>
        </header>

        {!isJoin && (
          <ul className="grid min-h-0 flex-1 grid-cols-4 content-start gap-[1.6cqw]">
            {teamList.map((team) => (
              <li
                key={team.id}
                data-flip-id={`team-${team.id}`}
                data-flip-leave
                className="flex flex-col items-center gap-[0.8cqw] squircle-xl border bg-card p-[2cqw] text-center"
              >
                <Mascot mascot={team.mascot} className="size-[6.4cqw]" />
                <p className="text-[1.6cqw] leading-tight font-semibold tracking-[-0.03em]">
                  {team.name}
                </p>
                <p className="text-[1.1cqw] text-muted-foreground">
                  {team.members.length} joined
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </StageFrame>
  )
}
