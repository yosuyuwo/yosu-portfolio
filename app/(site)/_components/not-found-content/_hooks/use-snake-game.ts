import { useEffect, useRef, useState } from "react"

import {
  startSnakeGame,
  type GameMode,
  type SnakeGame,
} from "../_lib/snake-game"
import type { Turn } from "../_lib/snake"

const HINT_DELAY_MS = 4000

export function useSnakeGame() {
  const areaRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const gameRef = useRef<SnakeGame | null>(null)
  const [mode, setMode] = useState<GameMode>("idle")
  const [score, setScore] = useState(0)
  const [hasWaited, setHasWaited] = useState(false)

  useEffect(() => {
    const area = areaRef.current
    const canvas = canvasRef.current
    if (!area || !canvas) return
    const game = startSnakeGame({
      area,
      canvas,
      onModeChange: setMode,
      onScoreChange: setScore,
    })
    gameRef.current = game
    return () => {
      game.destroy()
      gameRef.current = null
    }
  }, [])

  useEffect(() => {
    const id = window.setTimeout(() => setHasWaited(true), HINT_DELAY_MS)
    return () => window.clearTimeout(id)
  }, [])

  function steer(side: Turn) {
    gameRef.current?.steer(side)
  }

  return {
    areaRef,
    canvasRef,
    mode,
    score,
    steer,
    isHintShown: hasWaited || mode !== "idle",
  }
}
