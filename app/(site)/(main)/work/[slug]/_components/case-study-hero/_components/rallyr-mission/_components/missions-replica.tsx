import { SearchIcon, SparkleIcon } from "lucide-react"

import { cn } from "@/lib/utils"

import { FILTERS, MISSIONS, NAV } from "../_lib/missions"
import { Initials, MissionCard } from "./mission-card"
import { RallyrMark } from "./rallyr-mark"

function TopBar() {
  return (
    <div className="flex h-16 items-center gap-10 border-b border-[#0b1f14]/[0.08] bg-white px-8">
      <div className="flex items-center gap-2.5 text-[#0b1f14]">
        <RallyrMark className="size-7" />
        <span className="text-lg font-semibold tracking-tight">Rallyr</span>
      </div>
      <nav className="flex gap-6 text-sm">
        {NAV.map((item) => (
          <span
            key={item}
            className={cn(
              item === "Missions"
                ? "font-medium text-[#0b1f14]"
                : "text-[#5b7566]"
            )}
          >
            {item}
          </span>
        ))}
      </nav>
      <div className="ml-auto flex items-center gap-3">
        <span className="flex items-center gap-1.5 rounded-md bg-[#e8f1eb] px-2.5 py-1.5 text-sm font-medium text-[#166534] tabular-nums">
          <SparkleIcon className="size-3.5" /> 1,240 XP
        </span>
        <Initials name="Ayla" tint="#86efac" className="size-9 text-sm" />
      </div>
    </div>
  )
}

// a stand-in for the missions page, drawn at desktop size; the hero shows only its top-left corner
export function MissionsReplica() {
  return (
    <div
      data-replica-frame
      className="w-[2240px] overflow-hidden squircle-lg bg-[#f7faf8] shadow-2xl ring-1 shadow-black/40 ring-white/10"
    >
      <TopBar />
      <div className="flex flex-col gap-7 px-8 pt-9 pb-16">
        <div className="flex items-center gap-3">
          <p className="text-4xl font-semibold tracking-tight text-[#0b1f14]">
            Missions
          </p>
          <span className="rounded-md bg-[#0b1f14] px-2 py-1 text-xs font-semibold text-[#dcfce7]">
            Replica
          </span>
        </div>
        <div className="flex items-center gap-2">
          {FILTERS.map((filter) => (
            <span
              key={filter}
              className={cn(
                "rounded-md px-3 py-1.5 text-sm",
                filter === "All"
                  ? "bg-[#0b1f14] font-medium text-[#f0fdf4]"
                  : "bg-[#e8f1eb] text-[#1f3d2b]"
              )}
            >
              {filter}
            </span>
          ))}
          <span className="ml-auto flex w-72 items-center gap-2 squircle bg-white px-3 py-2 text-sm text-[#7a8f82] ring-1 ring-[#0b1f14]/[0.08]">
            <SearchIcon className="size-4" /> Search missions
          </span>
        </div>
        <div className="grid grid-cols-4 gap-4">
          {MISSIONS.map((mission) => (
            <MissionCard key={mission.title} mission={mission} />
          ))}
        </div>
      </div>
    </div>
  )
}
