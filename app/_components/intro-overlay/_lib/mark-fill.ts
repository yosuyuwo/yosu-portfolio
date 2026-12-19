import gsap from "gsap"

// the least time a full fill takes, so a cached load still reads as one
const FILL_S = 1.4
const MIN_STEP_S = 0.25

// wider than the box, whose tight tracking would crop the last letter
function fillInset(share: number): string {
  return `inset(${100 - share * 100}% -5% 0% -5%)`
}

export const FILL_EMPTY = fillInset(0)

type MarkFill = {
  to: (share: number) => void
  done: Promise<void>
}

/** Fills `mark` from the bottom up, following the load without jumping; `done` settles once it is full. */
export function createMarkFill(
  mark: Element,
  onFill: (share: number) => void
): MarkFill {
  const level = { share: 0 }
  let finish = () => {}
  const done = new Promise<void>((resolve) => {
    finish = resolve
  })

  function render() {
    gsap.set(mark, { clipPath: fillInset(level.share) })
    onFill(level.share)
  }

  return {
    done,
    to(share) {
      gsap.to(level, {
        share,
        duration: Math.max(MIN_STEP_S, (share - level.share) * FILL_S),
        ease: "none",
        overwrite: true,
        onUpdate: render,
        onComplete: share === 1 ? finish : undefined,
      })
    },
  }
}
