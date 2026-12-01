import type { SlideTone } from "./deck"

export const PHASES = ["slides", "hackathon", "pitching", "reveal"] as const

export type Phase = (typeof PHASES)[number]

export const SCREENS = [
  "slide",
  "join",
  "teams",
  "timer",
  "pitch",
  "results",
] as const

export type Screen = (typeof SCREENS)[number]

export const SCREEN_LABELS: Record<Screen, string> = {
  slide: "Slide",
  join: "Join",
  teams: "Teams",
  timer: "Timer",
  pitch: "Pitch",
  results: "Results",
}

export function toScreen(value: string | null | undefined): Screen {
  return SCREENS.find((screen) => screen === value) ?? "slide"
}

export type SessionState = {
  phase: Phase
  sessionCode: string | null
  isJoiningOpen: boolean
  screen: Screen
  slideIndex: number
  slideStep: number
  maxSlideReached: number
  submissionsOpen: boolean
  pitchingTeamId: string | null
  isRevealed: boolean
  timerLabel: string | null
  timerSubtitle: string | null
  timerTone: SlideTone
  timerEndsAt: string | null
  timerSeconds: number | null
}

// the realtime RLS policies in supabase/ciputra-realtime-private.sql allow this exact topic
export function liveChannel(): string {
  return "uc:session"
}

export function teamChannel(teamId: string): string {
  return `ciputra:team:${teamId}`
}

export function noteChannel(fileId: string): string {
  return `ciputra:note:${fileId}`
}

export type LiveEvent = "state" | "poll" | "votes" | "teams"
export type TeamEvent = "files" | "submission"
