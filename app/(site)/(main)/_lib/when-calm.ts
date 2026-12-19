const CALM_FRAME_MS = 34
const CALM_FRAMES = 4
const MAX_WAIT_MS = 1500

// a page still hydrating drops frames, and an entrance would be over before one was drawn
export function whenCalm(onCalm: () => void): () => void {
  const startedAt = performance.now()
  let last = startedAt
  let calmFrames = 0
  let frameId = requestAnimationFrame(function check() {
    const now = performance.now()
    calmFrames = now - last < CALM_FRAME_MS ? calmFrames + 1 : 0
    last = now
    if (calmFrames >= CALM_FRAMES || now - startedAt > MAX_WAIT_MS) {
      onCalm()
      return
    }
    frameId = requestAnimationFrame(check)
  })
  return () => cancelAnimationFrame(frameId)
}
