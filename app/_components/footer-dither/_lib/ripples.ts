import gsap from "gsap"

// enough that a ripple has all but faded before rapid clicking needs its slot back
export const RIPPLE_SLOTS = 12
const DURATION_S = 1.5

type Ripple = { x: number; y: number; progress: number }

export function createRipples() {
  const ripples: Ripple[] = Array.from({ length: RIPPLE_SLOTS }, () => ({
    x: 0,
    y: 0,
    progress: 0,
  }))
  const uniforms = new Float32Array(RIPPLE_SLOTS * 3)

  return {
    start(x: number, y: number) {
      const slot =
        ripples.find((ripple) => ripple.progress === 0) ??
        ripples.reduce((a, b) => (b.progress > a.progress ? b : a))
      gsap.killTweensOf(slot)
      Object.assign(slot, { x, y, progress: 0.001 })
      gsap.to(slot, {
        progress: 1,
        duration: DURATION_S,
        ease: "power2.out",
        onComplete: () => void Object.assign(slot, { progress: 0 }),
      })
    },
    isActive: () => ripples.some((ripple) => ripple.progress > 0),
    toUniforms() {
      ripples.forEach(({ x, y, progress }, i) =>
        uniforms.set([x, y, progress], i * 3)
      )
      return uniforms
    },
    stop: () => gsap.killTweensOf(ripples),
  }
}
