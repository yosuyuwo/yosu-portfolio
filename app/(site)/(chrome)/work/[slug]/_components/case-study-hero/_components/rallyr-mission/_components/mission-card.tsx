import { CoinsIcon, ListChecksIcon, SparkleIcon, UsersIcon } from "lucide-react"
import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

import type { Mission, MissionStatus } from "../_lib/missions"

const CHIP_TONES = {
  plain: "bg-[#e8f1eb] text-[#1f3d2b]",
  live: "bg-[#4ade80] text-[#052e16]",
  soon: "bg-[#dcfce7] text-[#166534]",
  done: "bg-[#eef2ef] text-[#6b7f73]",
} as const

const STATUS_TONE: Record<MissionStatus, keyof typeof CHIP_TONES> = {
  Live: "live",
  "Starts soon": "soon",
  Ended: "done",
}

export function Chip({
  children,
  tone = "plain",
}: {
  children: ReactNode
  tone?: keyof typeof CHIP_TONES
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium",
        CHIP_TONES[tone]
      )}
    >
      {children}
    </span>
  )
}

export function Initials({
  name,
  tint,
  className,
}: {
  name: string
  tint: string
  className?: string
}) {
  const letters = name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
  return (
    <span
      className={cn(
        "grid shrink-0 place-items-center rounded-lg font-semibold text-[#052e16]",
        className
      )}
      style={{ backgroundColor: tint }}
    >
      {letters}
    </span>
  )
}

export function MissionCard({ mission }: { mission: Mission }) {
  return (
    <article
      data-replica-card
      className="flex flex-col gap-5 squircle-lg bg-white p-6 ring-1 ring-[#0b1f14]/[0.08] transition-[translate,box-shadow] duration-normal ease-out-expo hover:-translate-y-1 hover:shadow-lg hover:shadow-[#0b1f14]/10"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h3 className="text-lg font-semibold text-[#0b1f14]">
            {mission.title}
          </h3>
          <p className="text-sm text-[#5b7566]">
            {mission.pick} · {mission.payout}
          </p>
        </div>
        <Chip tone={STATUS_TONE[mission.status]}>{mission.status}</Chip>
      </div>
      <div className="flex flex-wrap gap-2">
        <Chip>
          <CoinsIcon className="size-3.5" /> {mission.prize}
        </Chip>
        <Chip>
          <SparkleIcon className="size-3.5" /> {mission.xp} XP
        </Chip>
        <Chip>
          <ListChecksIcon className="size-3.5" /> {mission.steps} steps
        </Chip>
      </div>
      <div className="mt-auto flex items-center gap-3 border-t border-[#0b1f14]/[0.08] pt-4">
        <Initials
          name={mission.community.name}
          tint={mission.community.tint}
          className="size-9 text-sm"
        />
        <div className="flex flex-1 flex-col">
          <span className="text-sm font-medium text-[#0b1f14]">
            {mission.community.name}
          </span>
          <span className="text-xs text-[#5b7566]">
            {mission.community.topic}
          </span>
        </div>
        {mission.joined > 0 ? (
          <span className="flex items-center gap-1.5 text-sm text-[#5b7566] tabular-nums">
            <UsersIcon className="size-3.5" />{" "}
            {mission.joined.toLocaleString("en-US")} joined
          </span>
        ) : null}
      </div>
    </article>
  )
}
