import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { cn } from "@/lib/utils"

import type { GameMode } from "../_lib/snake-game"

type Props = {
  mode: GameMode
  score: number
  isShown: boolean
}

const KEY_CLASSES =
  "h-5.5 min-w-5.5 rounded-md border border-b-2 bg-background px-1.25 font-mono font-normal text-foreground"

function Keys({ keys }: { keys: readonly string[] }) {
  return (
    <KbdGroup>
      {keys.map((key) => (
        <Kbd key={key} className={KEY_CLASSES}>
          {key}
        </Kbd>
      ))}
    </KbdGroup>
  )
}

function IdleHint() {
  return (
    <>
      <span className="contents pointer-coarse:hidden">
        <Keys keys={["A", "←"]} />
        <span>turn left</span>
        <span aria-hidden>·</span>
        <Keys keys={["D", "→"]} />
        <span>turn right</span>
      </span>
      <span className="pointer-fine:hidden">
        Tap the arrows to steer the snake
      </span>
    </>
  )
}

function OverHint({ score }: { score: number }) {
  return (
    <>
      <span className="font-mono text-destructive">Game over · {score}</span>
      <span className="pointer-coarse:hidden">
        <Kbd className={KEY_CLASSES}>Space</Kbd> to restart
      </span>
      <span className="pointer-fine:hidden">Tap an arrow to restart</span>
    </>
  )
}

export function GameHint({ mode, score, isShown }: Props) {
  return (
    <div
      aria-live="polite"
      className={cn(
        "flex flex-wrap items-center justify-center gap-2.5 px-6 text-[13px] text-muted-foreground transition-[opacity,translate] duration-slow ease-out-expo motion-reduce:transition-none",
        isShown ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
      )}
    >
      {mode === "idle" && <IdleHint />}
      {mode === "playing" && <span className="font-mono">Score {score}</span>}
      {mode === "over" && <OverHint score={score} />}
    </div>
  )
}
