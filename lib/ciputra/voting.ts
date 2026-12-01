import { isSlideOpen, type DeckState } from "./deck"
import type { Phase, SessionState } from "./session"

export type PitchVoteError = "not-pitching" | "not-current-team" | "own-team"

export const PITCH_VOTE_MESSAGES: Record<PitchVoteError, string> = {
  "not-pitching": "Voting opens when pitching starts.",
  "not-current-team": "This team is no longer pitching.",
  "own-team": "You can't vote for your own team.",
}

type PitchVoteContext = {
  phase: Phase
  pitchingTeamId: string | null
  targetTeamId: string
  voterTeamId: string
}

export function checkPitchVote({
  phase,
  pitchingTeamId,
  targetTeamId,
  voterTeamId,
}: PitchVoteContext): PitchVoteError | null {
  if (phase !== "pitching" || !pitchingTeamId) return "not-pitching"
  if (targetTeamId !== pitchingTeamId) return "not-current-team"
  if (targetTeamId === voterTeamId) return "own-team"
  return null
}

export function canSeeScores(state: Pick<SessionState, "isRevealed">): boolean {
  return state.isRevealed
}

export type PollState = {
  showResults: boolean
}

export function canVoteInPoll(
  slideIndex: number,
  state: Pick<DeckState, "phase" | "maxSlideReached">
): boolean {
  return isSlideOpen(slideIndex, state)
}

export function canSeePollResults(
  poll: PollState | null,
  isPresenter: boolean
): boolean {
  return isPresenter || (poll?.showResults ?? false)
}
