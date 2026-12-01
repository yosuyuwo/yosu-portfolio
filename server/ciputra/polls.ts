import "server-only"

import type { PollCounts } from "@/lib/ciputra/deck"
import type { PollState } from "@/lib/ciputra/voting"

import type { CiputraDb } from "./db"
import { unwrap, unwrapMaybe } from "./procedures"

const NO_SESSION = ""

export function pollSessionKey(sessionCode: string | null): string {
  return sessionCode ?? NO_SESSION
}

export async function readPoll(
  db: CiputraDb,
  sessionCode: string | null,
  slideId: string
): Promise<PollState | null> {
  const row = unwrapMaybe(
    "read poll",
    await db
      .from("ciputra_polls")
      .select("show_results")
      .eq("session_code", pollSessionKey(sessionCode))
      .eq("slide_id", slideId)
      .maybeSingle()
  )
  return row ? { showResults: row.show_results } : null
}

export async function readPolls(
  db: CiputraDb,
  sessionCode: string | null
): Promise<Record<string, PollState>> {
  const rows = unwrap(
    "load polls",
    await db
      .from("ciputra_polls")
      .select("slide_id, show_results")
      .eq("session_code", pollSessionKey(sessionCode))
  )
  return Object.fromEntries(
    rows.map((row) => [row.slide_id, { showResults: row.show_results }])
  )
}

async function sessionStudentIds(
  db: CiputraDb,
  sessionCode: string
): Promise<string[]> {
  const rows = unwrap(
    "load session students",
    await db
      .from("ciputra_students")
      .select("id")
      .eq("session_code", sessionCode)
  )
  return rows.map((row) => row.id)
}

export async function countPollVotes(
  db: CiputraDb,
  slideId: string,
  sessionCode: string | null
): Promise<PollCounts> {
  const query = db
    .from("ciputra_poll_votes")
    .select("choice")
    .eq("slide_id", slideId)
  const votes = unwrap(
    "count poll votes",
    sessionCode
      ? await query.in("student_id", await sessionStudentIds(db, sessionCode))
      : await query
  )
  return votes.reduce<Record<string, number>>(
    (counts, vote) => ({
      ...counts,
      [vote.choice]: (counts[vote.choice] ?? 0) + 1,
    }),
    {}
  )
}
