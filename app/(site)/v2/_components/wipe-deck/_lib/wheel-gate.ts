const GESTURE_GAP_MS = 120
const HOLD_MS = 350
const NOTCH_PX = 30

export type WheelGate = {
  accepts: (deltaY: number, now: number) => boolean
  close: (now: number) => void
}

// one gesture moves one panel: after a landing, a trackpad's fading momentum is ignored, a wheel still being turned is not
export function createWheelGate(): WheelGate {
  let isCoasting = false
  let closedAt = 0
  let lastAt = -Infinity
  let lastSize = 0

  return {
    accepts(deltaY, now) {
      const size = Math.abs(deltaY)
      const isNewGesture = now - lastAt > GESTURE_GAP_MS
      const isStillTurning =
        now - closedAt > HOLD_MS && size >= NOTCH_PX && size >= lastSize
      if (isNewGesture || isStillTurning) isCoasting = false
      lastAt = now
      lastSize = size
      return !isCoasting
    },
    close(now) {
      isCoasting = true
      closedAt = now
    },
  }
}
