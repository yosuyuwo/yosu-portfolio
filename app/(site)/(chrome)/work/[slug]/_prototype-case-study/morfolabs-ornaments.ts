import gsap from "gsap"

// Morfolabs' service illustrations and their loops, ported from SVG to a 2D canvas; each lives in a 97-unit square
const LIME = "#9CE307"
const OVERLAP = "#364F1B"
export const ORNAMENT_UNITS = 97
// the loops start this far apart so they never move in step
const START_STAGGER_S = 0.7

type Ctx = CanvasRenderingContext2D
export type Ornament = {
  draw: (ctx: Ctx) => void
  play: (onUpdate: () => void) => gsap.core.Timeline
}

function disc(ctx: Ctx, cx: number, cy: number, r: number) {
  ctx.beginPath()
  ctx.arc(cx, cy, r, 0, Math.PI * 2)
}

function consulting(): Ornament {
  const s = { a: 35.11, b: 62 }
  return {
    draw(ctx) {
      ctx.fillStyle = LIME
      disc(ctx, 40.36, s.a, 21)
      ctx.fill()
      disc(ctx, 54.64, s.b, 21)
      ctx.fill()
      ctx.save()
      disc(ctx, 40.36, s.a, 21)
      ctx.clip()
      ctx.fillStyle = OVERLAP
      disc(ctx, 54.64, s.b, 21)
      ctx.fill()
      ctx.restore()
    },
    play: (onUpdate) =>
      gsap
        .timeline({ repeat: -1, yoyo: true, repeatDelay: 1, onUpdate })
        .to(s, { a: 41.11, b: 56, duration: 1.4, ease: "power2.inOut" }),
  }
}

const EXCHANGE = {
  bottom: {
    d: "M51.46 52.59C54.13 54.12 54.13 57.97 51.46 59.51L24.54 75.06C21.87 76.6 18.54 74.67 18.54 71.6V40.5C18.54 37.42 21.87 35.5 24.54 37.04L51.46 52.59Z",
    cx: 35,
    cy: 57.8,
  },
  top: {
    d: "M45.54 44.42C42.87 42.88 42.87 39.03 45.54 37.49L72.46 21.94C75.13 20.4 78.46 22.33 78.46 25.41V56.5C78.46 59.58 75.13 61.5 72.46 59.96L45.54 44.42Z",
    cx: 62,
    cy: 39.2,
  },
}

function exchange(): Ornament {
  const s = { x: 0, y: 0, turn: 0 }
  let paths: Path2D[] | null = null
  return {
    draw(ctx) {
      paths ??= [EXCHANGE.bottom.d, EXCHANGE.top.d].map((d) => new Path2D(d))
      ctx.fillStyle = LIME
      const parts = [
        { shape: EXCHANGE.bottom, path: paths[0], sign: 1 },
        { shape: EXCHANGE.top, path: paths[1], sign: -1 },
      ]
      for (const { shape, path, sign } of parts) {
        ctx.save()
        ctx.translate(shape.cx + sign * s.x, shape.cy - sign * s.y)
        ctx.rotate((s.turn * Math.PI) / 180)
        ctx.translate(-shape.cx, -shape.cy)
        ctx.fill(path)
        ctx.restore()
      }
    },
    play: (onUpdate) =>
      gsap
        .timeline({
          repeat: -1,
          repeatDelay: 2,
          onUpdate,
          defaults: { duration: 0.4, ease: "power2.inOut" },
        })
        .to(s, { x: 27 })
        .to(s, { y: 19 }, "+=0.12")
        .to(s, { turn: 180 }, "+=0.12")
        .to(s, { x: 0 }, "+=2")
        .to(s, { y: 0 }, "+=0.12")
        .to(s, { turn: 360 }, "+=0.12")
        .set(s, { turn: 0 }),
  }
}

// box 44 tall plus a 9-unit connector: each step slides the stack down one 53-unit pitch
function development(): Ornament {
  const s = { y: 0 }
  return {
    draw(ctx) {
      ctx.fillStyle = LIME
      ctx.beginPath()
      for (const top of [-106, -53, 0, 53]) {
        ctx.roundRect(31, top + s.y, 35.83, 44, 9)
      }
      ctx.fill()
      ctx.globalAlpha = 0.3
      for (const top of [-62, -9, 44]) {
        ctx.fillRect(43.2, top + s.y, 10.67, 9)
      }
      ctx.globalAlpha = 1
    },
    play: (onUpdate) =>
      gsap
        .timeline({ repeat: -1, repeatDelay: 2, onUpdate })
        .to(s, { y: 53, duration: 0.6, ease: "power2.inOut" })
        .to(s, { y: 106, duration: 0.6, ease: "power2.inOut" }, "+=2")
        .set(s, { y: 0 }),
  }
}

// bars share a baseline at 77, so each state is just a new top
function management(): Ornament {
  const s = { left: 48.1, centre: 20, right: 35.25 }
  const BASE = 77
  return {
    draw(ctx) {
      ctx.fillStyle = LIME
      ctx.beginPath()
      ctx.roundRect(11.07, s.left, 22.48, BASE - s.left, 6.42)
      ctx.roundRect(36.76, s.centre, 22.48, BASE - s.centre, 6.42)
      ctx.roundRect(62.45, s.right, 22.48, BASE - s.right, 6.42)
      ctx.fill()
    },
    play(onUpdate) {
      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 2,
        onUpdate,
        defaults: { duration: 0.5, ease: "power2.inOut" },
      })
      const states = [
        { left: 20, centre: 48, right: 20 },
        { left: 42, centre: 20, right: 48 },
        { left: 48, centre: 35, right: 20 },
        { left: 48.1, centre: 20, right: 35.25 },
      ]
      states.forEach((state, i) => {
        tl.to(s, { left: state.left }, i === 0 ? 0 : "+=0.4")
          .to(s, { centre: state.centre }, "<0.1")
          .to(s, { right: state.right }, "<0.1")
      })
      return tl
    },
  }
}

const SPOT = {
  top: { x: 48, y: 37.97 },
  left: { x: 25.94, y: 60.03 },
  right: { x: 70.06, y: 60.03 },
  exit: { x: 84, y: 74 },
  entry: { x: 15, y: 72 },
}

// each cycle the bottom-right dot leaves, the others rotate one spot, and it re-enters bottom-left
function marketing(): Ornament {
  const dots = [SPOT.top, SPOT.left, SPOT.right].map((spot) => ({
    ...spot,
    alpha: 1,
  }))
  return {
    draw(ctx) {
      ctx.fillStyle = LIME
      for (const dot of dots) {
        ctx.globalAlpha = dot.alpha
        disc(ctx, dot.x, dot.y, 14.97)
        ctx.fill()
      }
      ctx.globalAlpha = 1
    },
    play(onUpdate) {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 2, onUpdate })
      const cycles = [
        [2, 0, 1],
        [0, 1, 2],
        [1, 2, 0],
      ]
      cycles.forEach(([leaving, toRight, toTop], i) => {
        const dur = 0.45
        tl.to(
          dots[leaving],
          { ...SPOT.exit, alpha: 0, duration: dur, ease: "power2.in" },
          i === 0 ? 0 : "+=2"
        )
          .to(
            dots[toRight],
            { ...SPOT.right, duration: dur, ease: "power2.inOut" },
            "+=0.15"
          )
          .to(
            dots[toTop],
            { ...SPOT.top, duration: dur, ease: "power2.inOut" },
            "<"
          )
          .set(dots[leaving], { ...SPOT.entry, alpha: 0 })
          .to(
            dots[leaving],
            { ...SPOT.left, alpha: 1, duration: dur, ease: "power2.out" },
            "<"
          )
      })
      return tl
    },
  }
}

export function createOrnaments(): Ornament[] {
  return [consulting(), marketing(), exchange(), development(), management()]
}

export function playOrnaments(
  ornaments: Ornament[],
  onUpdate: () => void
): gsap.core.Timeline[] {
  return ornaments.map((ornament, i) =>
    ornament.play(onUpdate).delay(i * START_STAGGER_S)
  )
}
