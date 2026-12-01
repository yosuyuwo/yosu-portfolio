import { slideStepCount } from "@/lib/ciputra/deck"
import { handoutSlides } from "@/lib/ciputra/handout"
import { getSlides } from "@/server/ciputra/decks"
import { requireRequestSite } from "@/server/ciputra/site"

import { SlideStage } from "../../../_components/slide-stage"
import type { StageQuizRound } from "../../../_components/stage-quiz"

const SLIDE_PAGE = "@page{size:1280px 720px;margin:0}"
const ANSWER_ONLY: StageQuizRound = { answers: [], teams: [], isRevealed: true }

export async function SlidesDeck() {
  const slides = handoutSlides(getSlides(await requireRequestSite()))

  return (
    <>
      <style>{SLIDE_PAGE}</style>
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-8 print:max-w-none print:gap-0 print:p-0">
        {slides.map((slide, index) => (
          <SlideStage
            key={slide.id}
            slide={slide}
            index={index}
            count={slides.length}
            revealed={slideStepCount(slide)}
            quizRound={slide.poll?.kind === "quiz" ? ANSWER_ONLY : null}
            className="break-inside-avoid break-after-page rounded-2xl border last:break-after-auto print:rounded-none print:border-0"
          />
        ))}
      </main>
    </>
  )
}
