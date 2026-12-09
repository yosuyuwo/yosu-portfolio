import { ArrowLeft, ArrowRight, type LucideIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

import type { Turn } from "../_lib/snake"

type Props = {
  onTurn: (side: Turn) => void
}

const CONTROLS: readonly { side: Turn; label: string; Icon: LucideIcon }[] = [
  { side: "left", label: "Turn left", Icon: ArrowLeft },
  { side: "right", label: "Turn right", Icon: ArrowRight },
]

export function TurnControls({ onTurn }: Props) {
  return (
    <div className="flex gap-4 pointer-fine:hidden">
      {CONTROLS.map(({ side, label, Icon }) => (
        <Tooltip key={side}>
          <TooltipTrigger
            render={
              <Button
                type="button"
                variant="outline"
                aria-label={label}
                onClick={() => onTurn(side)}
                className="size-16 touch-manipulation squircle-lg bg-background/80 backdrop-blur-sm active:bg-muted"
              />
            }
          >
            <Icon strokeWidth={1.6} className="size-6" />
          </TooltipTrigger>
          <TooltipContent>{label}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  )
}
