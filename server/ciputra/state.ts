import "server-only"

import { toSlideTone } from "@/lib/ciputra/deck"
import { toScreen, type SessionState } from "@/lib/ciputra/session"

import type { CiputraDb } from "./db"
import type { SessionRow, StateRow } from "./database.types"
import { assertOk, unwrap, unwrapMaybe } from "./procedures"

type ProgressRow = Pick<
  SessionRow,
  "slide_index" | "slide_step" | "max_slide_reached" | "screen"
>

export type ProgressPatch = Partial<ProgressRow>

const FRESH_PROGRESS: ProgressRow = {
  slide_index: 0,
  slide_step: 0,
  max_slide_reached: 0,
  screen: "slide",
}

function toSessionState(row: StateRow, progress: ProgressRow): SessionState {
  return {
    phase: row.phase,
    sessionCode: row.session_code,
    isJoiningOpen: row.joining_open ?? true,
    screen: toScreen(progress.screen),
    slideIndex: progress.slide_index,
    slideStep: progress.slide_step ?? 0,
    maxSlideReached: progress.max_slide_reached,
    submissionsOpen: row.submissions_open,
    pitchingTeamId: row.pitching_team_id,
    isRevealed: row.is_revealed,
    timerLabel: row.timer_label,
    timerSubtitle: row.timer_subtitle,
    timerTone: toSlideTone(row.timer_tone, "brand"),
    timerEndsAt: row.hackathon_ends_at,
    timerSeconds: row.timer_seconds,
  }
}

export async function readStateRow(db: CiputraDb): Promise<StateRow> {
  return unwrap(
    "read state",
    await db.from("ciputra_state").select("*").eq("id", 1).single()
  )
}

async function readProgress(
  db: CiputraDb,
  row: StateRow,
  sessionCode: string | null
): Promise<ProgressRow> {
  if (!sessionCode) return { ...row, screen: row.screen ?? "slide" }
  const session = unwrapMaybe(
    "read session progress",
    await db
      .from("ciputra_sessions")
      .select("slide_index, slide_step, max_slide_reached, screen")
      .eq("code", sessionCode)
      .maybeSingle()
  )
  return session ?? FRESH_PROGRESS
}

/** Reads the shared state with the deck progress of `sessionCode`, or of the active session when omitted. */
export async function readState(
  db: CiputraDb,
  sessionCode?: string | null
): Promise<SessionState> {
  const row = await readStateRow(db)
  const code = sessionCode === undefined ? row.session_code : sessionCode
  return toSessionState(row, await readProgress(db, row, code))
}

export async function updateState(
  db: CiputraDb,
  patch: Partial<Omit<StateRow, "id" | "updated_at">>
): Promise<SessionState> {
  assertOk(
    "update state",
    await db
      .from("ciputra_state")
      .update({ ...patch, updated_at: new Date().toISOString() })
      .eq("id", 1)
  )
  return readState(db)
}

export async function updateProgress(
  db: CiputraDb,
  sessionCode: string | null,
  patch: ProgressPatch
): Promise<SessionState> {
  const updatedAt = new Date().toISOString()
  const result = sessionCode
    ? await db
        .from("ciputra_sessions")
        .upsert({ code: sessionCode, ...patch, updated_at: updatedAt })
    : await db
        .from("ciputra_state")
        .update({ ...patch, updated_at: updatedAt })
        .eq("id", 1)
  assertOk("update deck progress", result)
  return readState(db)
}

export async function openSession(
  db: CiputraDb,
  code: string
): Promise<SessionState> {
  assertOk(
    "open session",
    await db
      .from("ciputra_sessions")
      .upsert({ code }, { onConflict: "code", ignoreDuplicates: true })
  )
  return updateState(db, { session_code: code, joining_open: true })
}
