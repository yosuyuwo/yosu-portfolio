"use client"

import { useState } from "react"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

import type { JoinView as JoinScreenView } from "../present/_components/join-screen"
import { useOverview } from "../_hooks/use-overview"
import { DangerZone } from "./danger-zone"
import { ScreenPage } from "./screen-page"
import { SessionCodePanel } from "./session-code-panel"
import { TeamsPanel } from "./teams-panel"
import { TimerSection } from "./timer-section"

const VIEWS: readonly { value: JoinScreenView; label: string }[] = [
  { value: "join", label: "Join code" },
  { value: "teams", label: "Teams" },
]

function isJoinView(value: string | undefined): value is JoinScreenView {
  return VIEWS.some((view) => view.value === value)
}

export function JoinView({ siteHost }: { siteHost: string }) {
  const overview = useOverview()
  const liveScreen = overview.data?.state.screen
  const [picked, setPicked] = useState<JoinScreenView | null>(null)
  const view = picked ?? (liveScreen === "teams" ? "teams" : "join")

  return (
    <ScreenPage
      screen={view}
      siteHost={siteHost}
      toolbar={
        <ToggleGroup
          aria-label="Join screen view"
          value={[view]}
          onValueChange={(next) => {
            const value = next[0]
            if (isJoinView(value)) setPicked(value)
          }}
          variant="outline"
          spacing={0}
        >
          {VIEWS.map(({ value, label }) => (
            <ToggleGroupItem
              key={value}
              value={value}
              className="h-9 px-3.5 data-[pressed]:bg-primary data-[pressed]:text-primary-foreground"
            >
              {label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      }
      below={
        <>
          <TeamsPanel />
          <TimerSection />
        </>
      }
    >
      {({ state }) => (
        <>
          <SessionCodePanel
            sessionCode={state.sessionCode}
            isJoiningOpen={state.isJoiningOpen}
          />
          <DangerZone />
        </>
      )}
    </ScreenPage>
  )
}
