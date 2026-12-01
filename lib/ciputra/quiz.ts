export const QUIZ_MAX_POINTS = 10
export const QUIZ_MIN_CORRECT_POINTS = 5
export const QUIZ_WINDOW_MS = 20_000

export type QuizAnswer = {
  teamId: string
  questionId: string
  choice: string
  points: number
  answeredAt: string
}

// a case with several questions gets the window once per question, so teams can split them
export function quizWindowMs(questionCount: number): number {
  return QUIZ_WINDOW_MS * Math.max(questionCount, 1)
}

export function quizPoints(
  isCorrect: boolean,
  elapsedMs: number,
  windowMs: number = QUIZ_WINDOW_MS
): number {
  if (!isCorrect) return 0
  const late = Math.min(Math.max(elapsedMs, 0), windowMs) / windowMs
  const span = QUIZ_MAX_POINTS - QUIZ_MIN_CORRECT_POINTS
  return Math.round(QUIZ_MAX_POINTS - span * late)
}

export function quizTotals(
  answers: readonly Pick<QuizAnswer, "teamId" | "points">[]
): Readonly<Record<string, number>> {
  return answers.reduce<Record<string, number>>(
    (totals, answer) => ({
      ...totals,
      [answer.teamId]: (totals[answer.teamId] ?? 0) + answer.points,
    }),
    {}
  )
}

export function byAnswerOrder<T extends Pick<QuizAnswer, "answeredAt">>(
  answers: readonly T[]
): T[] {
  return [...answers].sort((left, right) =>
    left.answeredAt.localeCompare(right.answeredAt)
  )
}

// the answer comes out once every team in the room has answered, or when the presenter shows results
export function isQuizRevealed(
  showResults: boolean,
  answeredTeams: number,
  sessionTeams: number
): boolean {
  return showResults || (sessionTeams > 0 && answeredTeams >= sessionTeams)
}

export function finishedTeams(
  answers: readonly Pick<QuizAnswer, "teamId" | "questionId">[],
  questionCount: number
): number {
  const answered = answers.reduce<Record<string, Set<string>>>(
    (byTeam, answer) => ({
      ...byTeam,
      [answer.teamId]: new Set([
        ...(byTeam[answer.teamId] ?? []),
        answer.questionId,
      ]),
    }),
    {}
  )
  return Object.values(answered).filter(
    (questions) => questions.size >= questionCount
  ).length
}
