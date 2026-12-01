import "server-only"

import type { QuizPoll, QuizQuestion } from "@/lib/ciputra/deck"
import {
  byAnswerOrder,
  finishedTeams,
  isQuizRevealed,
  quizPoints,
  quizTotals,
  quizWindowMs,
} from "@/lib/ciputra/quiz"

import type { CiputraDb } from "./db"
import { pollSessionKey } from "./polls"
import { assertOk, unwrap, unwrapMaybe } from "./procedures"

export type TeamQuizAnswer = {
  questionId: string
  teamId: string
  teamName: string
  mascot: string | null
  studentName: string
  choice: string
  points: number
  answeredAt: string
}

export async function markQuizOpened(
  db: CiputraDb,
  sessionCode: string | null,
  slideId: string
): Promise<string> {
  const session = pollSessionKey(sessionCode)
  const row = unwrapMaybe(
    "read quiz opening",
    await db
      .from("ciputra_polls")
      .select("opened_at")
      .eq("session_code", session)
      .eq("slide_id", slideId)
      .maybeSingle()
  )
  if (row?.opened_at) return row.opened_at
  const openedAt = new Date().toISOString()
  assertOk(
    "mark quiz opened",
    row
      ? await db
          .from("ciputra_polls")
          .update({ opened_at: openedAt })
          .eq("session_code", session)
          .eq("slide_id", slideId)
      : await db.from("ciputra_polls").insert({
          session_code: session,
          slide_id: slideId,
          opened_at: openedAt,
        })
  )
  return openedAt
}

type AnswerInput = {
  sessionCode: string | null
  slideId: string
  poll: QuizPoll
  question: QuizQuestion
  teamId: string
  studentId: string
  choice: string
}

export async function answerQuiz(
  db: CiputraDb,
  input: AnswerInput
): Promise<void> {
  const openedAt = await markQuizOpened(db, input.sessionCode, input.slideId)
  const now = new Date()
  const points = quizPoints(
    input.choice === input.question.answer,
    now.getTime() - new Date(openedAt).getTime(),
    quizWindowMs(input.poll.questions.length)
  )
  assertOk(
    "save quiz answer",
    await db.from("ciputra_quiz_answers").upsert(
      {
        session_code: pollSessionKey(input.sessionCode),
        slide_id: input.slideId,
        question_id: input.question.id,
        team_id: input.teamId,
        student_id: input.studentId,
        choice: input.choice,
        points,
        answered_at: now.toISOString(),
      },
      {
        onConflict: "session_code,slide_id,question_id,team_id",
        ignoreDuplicates: true,
      }
    )
  )
}

type AnswerRow = {
  question_id: string
  team_id: string
  student_id: string
  choice: string
  points: number
  answered_at: string
}

const ANSWER_COLUMNS =
  "question_id, team_id, student_id, choice, points, answered_at"

async function withNames(
  db: CiputraDb,
  rows: readonly AnswerRow[]
): Promise<TeamQuizAnswer[]> {
  if (rows.length === 0) return []
  const [teams, students] = await Promise.all([
    db
      .from("ciputra_teams")
      .select("id, name, mascot")
      .in(
        "id",
        rows.map((row) => row.team_id)
      ),
    db
      .from("ciputra_students")
      .select("id, name")
      .in(
        "id",
        rows.map((row) => row.student_id)
      ),
  ])
  const teamById = new Map(
    unwrap("load quiz teams", teams).map((team) => [team.id, team])
  )
  const nameById = new Map(
    unwrap("load quiz students", students).map((student) => [
      student.id,
      student.name,
    ])
  )
  return rows.map((row) => ({
    questionId: row.question_id,
    teamId: row.team_id,
    teamName: teamById.get(row.team_id)?.name ?? "Team",
    mascot: teamById.get(row.team_id)?.mascot ?? null,
    studentName: nameById.get(row.student_id) ?? "",
    choice: row.choice,
    points: row.points,
    answeredAt: row.answered_at,
  }))
}

export async function listQuizAnswers(
  db: CiputraDb,
  sessionCode: string | null,
  slideId: string
): Promise<TeamQuizAnswer[]> {
  const rows = unwrap(
    "list quiz answers",
    await db
      .from("ciputra_quiz_answers")
      .select(ANSWER_COLUMNS)
      .eq("session_code", pollSessionKey(sessionCode))
      .eq("slide_id", slideId)
  )
  return byAnswerOrder(await withNames(db, rows))
}

export function countQuizChoices(
  answers: readonly Pick<TeamQuizAnswer, "choice">[]
): Record<string, number> {
  return answers.reduce<Record<string, number>>(
    (counts, answer) => ({
      ...counts,
      [answer.choice]: (counts[answer.choice] ?? 0) + 1,
    }),
    {}
  )
}

export async function readQuizTotals(
  db: CiputraDb,
  sessionCode: string | null
): Promise<Readonly<Record<string, number>>> {
  const rows = unwrap(
    "read quiz totals",
    await db
      .from("ciputra_quiz_answers")
      .select("team_id, points")
      .eq("session_code", pollSessionKey(sessionCode))
  )
  return quizTotals(
    rows.map((row) => ({ teamId: row.team_id, points: row.points }))
  )
}

export type QuizTeam = { id: string; name: string; mascot: string | null }

export async function listSessionTeams(
  db: CiputraDb,
  sessionCode: string | null
): Promise<QuizTeam[]> {
  const students = db
    .from("ciputra_students")
    .select("team_id")
    .not("team_id", "is", null)
  const rows = unwrap(
    "list session students",
    await (sessionCode
      ? students.eq("session_code", sessionCode)
      : students.is("session_code", null))
  )
  const teamIds = [...new Set(rows.flatMap((row) => row.team_id ?? []))]
  if (teamIds.length === 0) return []
  return unwrap(
    "list session teams",
    await db
      .from("ciputra_teams")
      .select("id, name, mascot")
      .in("id", teamIds)
      .order("name")
  )
}

export type QuizRound = {
  answers: TeamQuizAnswer[]
  teams: QuizTeam[]
  isRevealed: boolean
}

export async function readQuizRound(
  db: CiputraDb,
  sessionCode: string | null,
  slideId: string,
  poll: QuizPoll,
  showResults: boolean
): Promise<QuizRound> {
  const [answers, teams] = await Promise.all([
    listQuizAnswers(db, sessionCode, slideId),
    listSessionTeams(db, sessionCode),
  ])
  const finished = finishedTeams(answers, poll.questions.length)
  return {
    answers,
    teams,
    isRevealed: isQuizRevealed(showResults, finished, teams.length),
  }
}

export function quizReasons(
  poll: QuizPoll
): Record<string, Record<string, string>> {
  return Object.fromEntries(
    poll.questions.map((question) => [
      question.id,
      Object.fromEntries(
        question.options.flatMap((option) =>
          option.reason ? [[option.id, option.reason]] : []
        )
      ),
    ])
  )
}

export function quizAnswerKey(poll: QuizPoll): Record<string, string> {
  return Object.fromEntries(
    poll.questions.flatMap((question) =>
      question.answer ? [[question.id, question.answer]] : []
    )
  )
}
