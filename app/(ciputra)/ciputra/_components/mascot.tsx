import type { ReactNode } from "react"

import { isMascot, type Mascot as MascotName } from "@/lib/ciputra/identity"
import { cn } from "@/lib/utils"

const INK = "#2a2320"

function Eyes({
  y = 52,
  gap = 14,
  r = 4.2,
}: {
  y?: number
  gap?: number
  r?: number
}) {
  return (
    <g>
      <circle cx={50 - gap} cy={y} r={r} fill={INK} />
      <circle cx={50 + gap} cy={y} r={r} fill={INK} />
      <circle cx={50 - gap + 1.4} cy={y - 1.5} r={r * 0.35} fill="#fff" />
      <circle cx={50 + gap + 1.4} cy={y - 1.5} r={r * 0.35} fill="#fff" />
    </g>
  )
}

function Cheeks({
  y = 62,
  gap = 22,
  color = "#f59ab0",
}: {
  y?: number
  gap?: number
  color?: string
}) {
  return (
    <g opacity={0.7}>
      <ellipse cx={50 - gap} cy={y} rx={5} ry={3} fill={color} />
      <ellipse cx={50 + gap} cy={y} rx={5} ry={3} fill={color} />
    </g>
  )
}

function Smile({ y = 64, width = 5 }: { y?: number; width?: number }) {
  return (
    <path
      d={`M${50 - width} ${y} Q${50 - width / 2} ${y + 4} 50 ${y} Q${50 + width / 2} ${y + 4} ${50 + width} ${y}`}
      fill="none"
      stroke={INK}
      strokeWidth={2}
      strokeLinecap="round"
    />
  )
}

const MASCOT_ART: Record<
  MascotName,
  { label: string; background: string; art: ReactNode }
> = {
  fox: {
    label: "Fox",
    background: "#ffe1c7",
    art: (
      <>
        <path d="M22 44 L26 14 L44 32 Z" fill="#ef7d32" />
        <path d="M78 44 L74 14 L56 32 Z" fill="#ef7d32" />
        <path d="M27 36 L28 22 L38 31 Z" fill="#ffd2b0" />
        <path d="M73 36 L72 22 L62 31 Z" fill="#ffd2b0" />
        <path
          d="M18 50 Q20 28 50 28 Q80 28 82 50 Q80 74 50 82 Q20 74 18 50 Z"
          fill="#ef7d32"
        />
        <path
          d="M30 60 Q38 54 50 62 Q62 54 70 60 Q66 78 50 82 Q34 78 30 60 Z"
          fill="#fff6ee"
        />
        <Eyes y={50} gap={15} />
        <ellipse cx={50} cy={63} rx={3.6} ry={2.6} fill={INK} />
        <Smile y={68} width={4} />
      </>
    ),
  },
  panda: {
    label: "Panda",
    background: "#dff3e4",
    art: (
      <>
        <circle cx={26} cy={30} r={11} fill={INK} />
        <circle cx={74} cy={30} r={11} fill={INK} />
        <ellipse cx={50} cy={54} rx={32} ry={29} fill="#fff" />
        <ellipse
          cx={37}
          cy={52}
          rx={8}
          ry={10}
          fill={INK}
          transform="rotate(-20 37 52)"
        />
        <ellipse
          cx={63}
          cy={52}
          rx={8}
          ry={10}
          fill={INK}
          transform="rotate(20 63 52)"
        />
        <circle cx={38} cy={51} r={3} fill="#fff" />
        <circle cx={62} cy={51} r={3} fill="#fff" />
        <ellipse cx={50} cy={63} rx={4} ry={2.8} fill={INK} />
        <Smile y={68} width={4} />
        <Cheeks y={66} gap={20} />
      </>
    ),
  },
  frog: {
    label: "Frog",
    background: "#e4f4c9",
    art: (
      <>
        <circle cx={32} cy={34} r={12} fill="#5fbf5a" />
        <circle cx={68} cy={34} r={12} fill="#5fbf5a" />
        <ellipse cx={50} cy={58} rx={36} ry={24} fill="#5fbf5a" />
        <circle cx={32} cy={34} r={7} fill="#fff" />
        <circle cx={68} cy={34} r={7} fill="#fff" />
        <circle cx={33} cy={35} r={4} fill={INK} />
        <circle cx={69} cy={35} r={4} fill={INK} />
        <path
          d="M32 62 Q50 76 68 62"
          fill="none"
          stroke={INK}
          strokeWidth={2.4}
          strokeLinecap="round"
        />
        <Cheeks y={60} gap={26} />
      </>
    ),
  },
  owl: {
    label: "Owl",
    background: "#efe3ff",
    art: (
      <>
        <path d="M24 30 L30 16 L40 28 Z" fill="#9c6b45" />
        <path d="M76 30 L70 16 L60 28 Z" fill="#9c6b45" />
        <ellipse cx={50} cy={54} rx={30} ry={30} fill="#9c6b45" />
        <ellipse cx={50} cy={64} rx={20} ry={18} fill="#e9cfa8" />
        <circle cx={38} cy={46} r={11} fill="#fff" />
        <circle cx={62} cy={46} r={11} fill="#fff" />
        <Eyes y={46} gap={12} r={5} />
        <path d="M46 56 L54 56 L50 63 Z" fill="#f2a93b" />
      </>
    ),
  },
  penguin: {
    label: "Penguin",
    background: "#d9ecff",
    art: (
      <>
        <ellipse cx={50} cy={52} rx={32} ry={31} fill="#2f3a4a" />
        <path
          d="M24 56 Q26 34 42 38 Q50 44 58 38 Q74 34 76 56 Q74 78 50 82 Q26 78 24 56 Z"
          fill="#fff"
        />
        <Eyes y={52} gap={12} />
        <path d="M44 60 L56 60 L50 67 Z" fill="#f59b2b" />
        <Cheeks y={64} gap={20} />
      </>
    ),
  },
  bunny: {
    label: "Bunny",
    background: "#ffe3ec",
    art: (
      <>
        <ellipse cx={37} cy={24} rx={8} ry={20} fill="#fff" />
        <ellipse cx={63} cy={24} rx={8} ry={20} fill="#fff" />
        <ellipse cx={37} cy={25} rx={4} ry={14} fill="#f7b6c8" />
        <ellipse cx={63} cy={25} rx={4} ry={14} fill="#f7b6c8" />
        <ellipse cx={50} cy={58} rx={30} ry={26} fill="#fff" />
        <Eyes y={54} gap={13} />
        <path d="M47 61 L53 61 L50 64.5 Z" fill="#f08aa6" />
        <path
          d="M50 64.5 L50 67 M50 67 Q46 70 44 68 M50 67 Q54 70 56 68"
          fill="none"
          stroke={INK}
          strokeWidth={1.8}
          strokeLinecap="round"
        />
        <Cheeks y={64} gap={20} />
      </>
    ),
  },
  cat: {
    label: "Cat",
    background: "#fff1c2",
    art: (
      <>
        <path d="M20 42 L24 14 L44 30 Z" fill="#8b8f9c" />
        <path d="M80 42 L76 14 L56 30 Z" fill="#8b8f9c" />
        <path d="M26 34 L27 22 L37 30 Z" fill="#f7b6c8" />
        <path d="M74 34 L73 22 L63 30 Z" fill="#f7b6c8" />
        <ellipse cx={50} cy={56} rx={32} ry={27} fill="#8b8f9c" />
        <path
          d="M40 36 L42 44 M50 33 L50 42 M60 36 L58 44"
          stroke="#6f7380"
          strokeWidth={2.4}
          strokeLinecap="round"
        />
        <Eyes y={54} gap={13} />
        <path d="M47 61 L53 61 L50 64 Z" fill="#f08aa6" />
        <Smile y={66} width={4} />
        <path
          d="M20 60 L32 62 M20 67 L32 66 M80 60 L68 62 M80 67 L68 66"
          stroke={INK}
          strokeWidth={1.4}
          strokeLinecap="round"
        />
      </>
    ),
  },
  koala: {
    label: "Koala",
    background: "#e6eef0",
    art: (
      <>
        <circle cx={22} cy={40} r={15} fill="#a3acb5" />
        <circle cx={78} cy={40} r={15} fill="#a3acb5" />
        <circle cx={22} cy={40} r={8} fill="#f0dfe4" />
        <circle cx={78} cy={40} r={8} fill="#f0dfe4" />
        <ellipse cx={50} cy={55} rx={29} ry={27} fill="#a3acb5" />
        <Eyes y={50} gap={12} />
        <ellipse cx={50} cy={61} rx={7} ry={9} fill={INK} />
        <circle cx={48} cy={58} r={1.6} fill="#fff" opacity={0.6} />
        <Cheeks y={64} gap={20} />
      </>
    ),
  },
  bear: {
    label: "Bear",
    background: "#f6e6d2",
    art: (
      <>
        <circle cx={26} cy={30} r={12} fill="#a0703f" />
        <circle cx={74} cy={30} r={12} fill="#a0703f" />
        <circle cx={26} cy={30} r={6} fill="#d9a877" />
        <circle cx={74} cy={30} r={6} fill="#d9a877" />
        <ellipse cx={50} cy={55} rx={31} ry={28} fill="#a0703f" />
        <ellipse cx={50} cy={64} rx={14} ry={11} fill="#e8c9a3" />
        <Eyes y={50} gap={13} />
        <ellipse cx={50} cy={60} rx={4.4} ry={3.2} fill={INK} />
        <Smile y={66} width={4} />
        <Cheeks y={62} gap={22} />
      </>
    ),
  },
  tiger: {
    label: "Tiger",
    background: "#fff0d6",
    art: (
      <>
        <circle cx={26} cy={30} r={10} fill="#f39a2e" />
        <circle cx={74} cy={30} r={10} fill="#f39a2e" />
        <circle cx={26} cy={30} r={5} fill="#fff6ee" />
        <circle cx={74} cy={30} r={5} fill="#fff6ee" />
        <ellipse cx={50} cy={55} rx={32} ry={28} fill="#f39a2e" />
        <path
          d="M44 28 L46 38 M50 27 L50 39 M56 28 L54 38 M19 50 L29 52 M20 58 L29 58 M81 50 L71 52 M80 58 L71 58"
          stroke={INK}
          strokeWidth={2.6}
          strokeLinecap="round"
        />
        <ellipse cx={50} cy={65} rx={16} ry={12} fill="#fff6ee" />
        <Eyes y={50} gap={13} />
        <path d="M46 59 L54 59 L50 63 Z" fill="#f08aa6" />
        <Smile y={66} width={4} />
      </>
    ),
  },
  lion: {
    label: "Lion",
    background: "#fdf3c4",
    art: (
      <>
        <circle cx={50} cy={52} r={38} fill="#c9762c" />
        <path
          d="M50 14 L58 22 L68 17 L70 28 L81 30 L77 40 L86 48 L77 56 L82 66 L71 68 L68 79 L58 75 L50 84 L42 75 L32 79 L29 68 L18 66 L23 56 L14 48 L23 40 L19 30 L30 28 L32 17 L42 22 Z"
          fill="#c9762c"
        />
        <ellipse cx={50} cy={54} rx={26} ry={24} fill="#f4c26b" />
        <Eyes y={50} gap={11} />
        <ellipse cx={50} cy={64} rx={10} ry={8} fill="#fde7b5" />
        <path d="M46 59 L54 59 L50 63 Z" fill="#8a4a20" />
        <Smile y={66} width={4} />
        <Cheeks y={60} gap={19} />
      </>
    ),
  },
  monkey: {
    label: "Monkey",
    background: "#e9f1d8",
    art: (
      <>
        <circle cx={18} cy={52} r={11} fill="#8a5a3b" />
        <circle cx={82} cy={52} r={11} fill="#8a5a3b" />
        <circle cx={18} cy={52} r={6} fill="#f1cfae" />
        <circle cx={82} cy={52} r={6} fill="#f1cfae" />
        <ellipse cx={50} cy={52} rx={30} ry={30} fill="#8a5a3b" />
        <path
          d="M28 56 Q28 38 40 40 Q50 46 60 40 Q72 38 72 56 Q70 78 50 80 Q30 78 28 56 Z"
          fill="#f1cfae"
        />
        <Eyes y={50} gap={10} />
        <circle cx={47} cy={60} r={1.4} fill={INK} />
        <circle cx={53} cy={60} r={1.4} fill={INK} />
        <path
          d="M40 66 Q50 74 60 66"
          fill="none"
          stroke={INK}
          strokeWidth={2.2}
          strokeLinecap="round"
        />
      </>
    ),
  },
  pig: {
    label: "Pig",
    background: "#ffe6e9",
    art: (
      <>
        <path d="M22 40 L26 18 L42 30 Z" fill="#f4a3b4" />
        <path d="M78 40 L74 18 L58 30 Z" fill="#f4a3b4" />
        <ellipse cx={50} cy={55} rx={32} ry={28} fill="#f9bfca" />
        <Eyes y={48} gap={14} />
        <ellipse cx={50} cy={62} rx={11} ry={8} fill="#f4a3b4" />
        <ellipse cx={46} cy={62} rx={2} ry={3} fill="#c9677d" />
        <ellipse cx={54} cy={62} rx={2} ry={3} fill="#c9677d" />
        <Smile y={73} width={4} />
        <Cheeks y={60} gap={24} color="#f08aa6" />
      </>
    ),
  },
  duck: {
    label: "Duck",
    background: "#dff2f7",
    art: (
      <>
        <path d="M48 22 Q50 12 56 16 Q52 18 52 24 Z" fill="#f6c935" />
        <ellipse cx={50} cy={54} rx={31} ry={30} fill="#f9d64a" />
        <Eyes y={48} gap={12} />
        <ellipse cx={50} cy={62} rx={13} ry={6} fill="#f39a2e" />
        <path
          d="M38 62 Q50 66 62 62"
          fill="none"
          stroke="#c7701b"
          strokeWidth={1.6}
          strokeLinecap="round"
        />
        <Cheeks y={58} gap={22} />
      </>
    ),
  },
  hamster: {
    label: "Hamster",
    background: "#fdeedd",
    art: (
      <>
        <circle cx={28} cy={30} r={9} fill="#e3a065" />
        <circle cx={72} cy={30} r={9} fill="#e3a065" />
        <circle cx={28} cy={30} r={5} fill="#f7c6c6" />
        <circle cx={72} cy={30} r={5} fill="#f7c6c6" />
        <ellipse cx={50} cy={56} rx={34} ry={28} fill="#e3a065" />
        <path
          d="M24 62 Q26 46 40 48 Q50 52 60 48 Q74 46 76 62 Q72 80 50 82 Q28 80 24 62 Z"
          fill="#fff3e3"
        />
        <Eyes y={48} gap={13} />
        <ellipse cx={50} cy={58} rx={3} ry={2.2} fill="#f08aa6" />
        <Smile y={63} width={4} />
        <Cheeks y={64} gap={20} />
      </>
    ),
  },
  raccoon: {
    label: "Raccoon",
    background: "#e7e9f3",
    art: (
      <>
        <path d="M22 40 L24 16 L42 30 Z" fill="#7d8291" />
        <path d="M78 40 L76 16 L58 30 Z" fill="#7d8291" />
        <ellipse cx={50} cy={55} rx={32} ry={28} fill="#9a9fad" />
        <path
          d="M20 52 Q30 40 46 50 Q50 54 54 50 Q70 40 80 52 Q72 60 58 56 Q50 54 42 56 Q28 60 20 52 Z"
          fill={INK}
        />
        <circle cx={36} cy={51} r={3.6} fill="#fff" />
        <circle cx={64} cy={51} r={3.6} fill="#fff" />
        <circle cx={36.8} cy={51} r={2} fill={INK} />
        <circle cx={64.8} cy={51} r={2} fill={INK} />
        <ellipse cx={50} cy={67} rx={13} ry={10} fill="#eef0f5" />
        <ellipse cx={50} cy={63} rx={3.6} ry={2.6} fill={INK} />
        <Smile y={69} width={4} />
      </>
    ),
  },
}

type Props = {
  mascot: string | null
  className?: string
  label?: string
}

export function Mascot({ mascot, className, label }: Props) {
  if (!mascot || !isMascot(mascot)) {
    return (
      <svg
        viewBox="0 0 100 100"
        role="img"
        aria-label={label ?? "No mascot yet"}
        className={cn("size-10 shrink-0 text-muted-foreground", className)}
      >
        <circle cx={50} cy={50} r={48} fill="var(--muted)" />
        <text
          x={50}
          y={64}
          textAnchor="middle"
          fontSize={40}
          fontWeight={600}
          fill="currentColor"
        >
          ?
        </text>
      </svg>
    )
  }
  const entry = MASCOT_ART[mascot]
  return (
    <svg
      viewBox="0 0 100 100"
      role="img"
      aria-label={label ?? entry.label}
      className={cn("size-10 shrink-0", className)}
    >
      <circle cx={50} cy={50} r={50} fill={entry.background} />
      {entry.art}
    </svg>
  )
}
