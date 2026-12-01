import { CircleDashed, Sparkles } from "lucide-react"
import { useId } from "react"
import { siClaude } from "simple-icons"

import type { OptionMark as OptionMarkName } from "@/lib/ciputra/deck"
import { cn } from "@/lib/utils"

const OPENAI_PATH =
  "M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z"

const GEMINI_PATH =
  "M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z"

const GEMINI_GLOWS = [
  { color: "#08B962", x1: 7, y1: 15.5, x2: 11, y2: 12, fade: 1 },
  { color: "#F94543", x1: 8, y1: 5.5, x2: 11.5, y2: 11, fade: 1 },
  { color: "#FABC12", x1: 3.5, y1: 13.5, x2: 17.5, y2: 12, fade: 0.46 },
] as const

type Props = {
  mark: OptionMarkName | undefined
  className?: string
}

export function OptionMark({ mark, className }: Props) {
  const glowId = useId()
  const frame = cn("shrink-0", className)

  if (mark === "claude") {
    return (
      <svg aria-hidden viewBox="0 0 24 24" className={frame}>
        <path d={siClaude.path} fill={`#${siClaude.hex}`} />
      </svg>
    )
  }
  if (mark === "chatgpt") {
    return (
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className={cn(frame, "fill-current")}
      >
        <path d={OPENAI_PATH} />
      </svg>
    )
  }
  if (mark === "gemini") {
    return (
      <svg aria-hidden viewBox="0 0 24 24" className={frame}>
        <path d={GEMINI_PATH} fill="#3186FF" />
        {GEMINI_GLOWS.map((glow, index) => (
          <path
            key={glow.color}
            d={GEMINI_PATH}
            fill={`url(#${glowId}-${index})`}
          />
        ))}
        <defs>
          {GEMINI_GLOWS.map((glow, index) => (
            <linearGradient
              key={glow.color}
              id={`${glowId}-${index}`}
              gradientUnits="userSpaceOnUse"
              x1={glow.x1}
              y1={glow.y1}
              x2={glow.x2}
              y2={glow.y2}
            >
              <stop stopColor={glow.color} />
              <stop offset={glow.fade} stopColor={glow.color} stopOpacity={0} />
            </linearGradient>
          ))}
        </defs>
      </svg>
    )
  }
  if (mark === "other") {
    return <Sparkles aria-hidden strokeWidth={1.5} className={frame} />
  }
  if (mark === "none") {
    return <CircleDashed aria-hidden strokeWidth={1.5} className={frame} />
  }
  return <span aria-hidden className={frame} />
}
