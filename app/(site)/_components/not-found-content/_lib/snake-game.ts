import { drawBoard, gridFor, readPalette, type Surface } from "./draw-board"
import {
  createBoard,
  refitBoard,
  step,
  turn,
  TURN_KEYS,
  type Board,
  type Cell,
  type Turn,
} from "./snake"

export type GameMode = "idle" | "playing" | "over"

interface SnakeGameOptions {
  area: HTMLElement
  canvas: HTMLCanvasElement
  onModeChange: (mode: GameMode) => void
  onScoreChange: (score: number) => void
}

export interface SnakeGame {
  steer: (side: Turn) => void
  destroy: () => void
}

const TICK_MS = 110
const CRASH_FADE_MS = 450
const OBSTACLE_DENSITY = 0.025
// two quick presses make a U-turn, so keep that many turns waiting for the next ticks
const MAX_QUEUED_TURNS = 2

function isTypingTarget(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
  )
}

function fitCanvas(
  canvas: HTMLCanvasElement,
  area: HTMLElement
): Surface | null {
  const ctx = canvas.getContext("2d")
  if (!ctx) return null
  const width = area.clientWidth
  const height = area.clientHeight
  const dpr = window.devicePixelRatio || 1
  canvas.width = width * dpr
  canvas.height = height * dpr
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  return { ctx, width, height }
}

// the snake cruises the clear centre lane until the visitor steers it out
export function startSnakeGame({
  area,
  canvas,
  onModeChange,
  onScoreChange,
}: SnakeGameOptions): SnakeGame {
  const isCalm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  const newBoard = () =>
    createBoard(gridFor(area.clientWidth, area.clientHeight), OBSTACLE_DENSITY)
  let surface = fitCanvas(canvas, area)
  let board: Board = newBoard()
  let mode: GameMode = "idle"
  let queued: readonly Cell[] = []
  let score = 0
  let crashFade = 0
  let fadeFrame = 0

  const draw = () => {
    if (surface) drawBoard(surface, board, readPalette(area), crashFade)
  }

  const setMode = (next: GameMode) => {
    mode = next
    onModeChange(next)
  }

  const setScore = (next: number) => {
    score = next
    onScoreChange(next)
  }

  const crash = () => {
    setMode("over")
    if (isCalm) {
      crashFade = 1
      draw()
      return
    }
    const start = performance.now()
    const fade = (now: number) => {
      crashFade = Math.min(1, (now - start) / CRASH_FADE_MS)
      draw()
      if (crashFade < 1) fadeFrame = requestAnimationFrame(fade)
    }
    fadeFrame = requestAnimationFrame(fade)
  }

  const tick = () => {
    if (mode === "over" || (mode === "idle" && isCalm)) return draw()
    const [dir = board.dir, ...rest] = queued
    queued = rest
    const result = step(board, dir)
    if (result.outcome === "crashed") {
      if (mode === "playing") return crash()
      board = newBoard()
      return draw()
    }
    board = result.board
    if (result.outcome === "ate" && mode === "playing") setScore(score + 1)
    draw()
  }

  const restart = () => {
    cancelAnimationFrame(fadeFrame)
    board = newBoard()
    crashFade = 0
    queued = []
    setScore(0)
    setMode("playing")
    draw()
  }

  const steer = (side: Turn) => {
    if (mode === "over") return restart()
    if (queued.length >= MAX_QUEUED_TURNS) return
    queued = [...queued, turn(queued.at(-1) ?? board.dir, side)]
    if (mode === "idle") setMode("playing")
  }

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return
    if (event.repeat || isTypingTarget(event.target)) return
    const side = TURN_KEYS[event.key.toLowerCase()]
    const isRestart = event.key === " " && mode === "over"
    if (!side && !isRestart) return
    // marking the key handled stops the site-wide "d" theme shortcut from firing too
    event.preventDefault()
    if (isRestart) return restart()
    if (side && mode !== "over") steer(side)
  }

  const resize = () => {
    surface = fitCanvas(canvas, area)
    const grid = gridFor(area.clientWidth, area.clientHeight)
    const hasGridChanged =
      grid.cols !== board.grid.cols || grid.rows !== board.grid.rows
    // an idle board is rebuilt so the clear lane stays centred
    if (hasGridChanged) {
      board = mode === "idle" ? newBoard() : refitBoard(board, grid)
    }
    draw()
  }

  const observer = new ResizeObserver(resize)
  observer.observe(area)
  const timer = window.setInterval(tick, TICK_MS)
  window.addEventListener("keydown", onKeyDown, { capture: true })
  draw()

  return {
    steer,
    destroy: () => {
      observer.disconnect()
      window.clearInterval(timer)
      window.removeEventListener("keydown", onKeyDown, { capture: true })
      cancelAnimationFrame(fadeFrame)
    },
  }
}
