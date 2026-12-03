import { isSlideOpen, type DeckState } from "./deck"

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
