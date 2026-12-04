export function normalizeSessionCode(input: string): string {
  return input.toUpperCase().replace(/[^A-Z0-9]/g, "")
}

function nameKey(name: string): string {
  return name.trim().replace(/\s+/g, " ").toLowerCase()
}

// students must arrive oldest first, so a returning name gets its original account
export function findReturningStudent<T extends { name: string }>(
  students: readonly T[],
  name: string
): T | undefined {
  const key = nameKey(name)
  return students.find((student) => nameKey(student.name) === key)
}

export const STUDENT_COLORS = [
  "#e4572e",
  "#f3a712",
  "#29a37a",
  "#2e86de",
  "#8e44ad",
  "#d63384",
  "#0f9db8",
  "#6c8a0b",
] as const

export function pickStudentColor(randomIndex: number): string {
  return STUDENT_COLORS[Math.abs(randomIndex) % STUDENT_COLORS.length]
}

export function initials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean)
  if (words.length === 0) return "?"
  const letters =
    words.length === 1
      ? words[0].slice(0, 2)
      : words[0][0] + words[words.length - 1][0]
  return letters.toUpperCase()
}

export const MASCOTS = [
  "fox",
  "panda",
  "frog",
  "owl",
  "penguin",
  "bunny",
  "cat",
  "koala",
  "bear",
  "tiger",
  "lion",
  "monkey",
  "pig",
  "duck",
  "hamster",
  "raccoon",
] as const

export type Mascot = (typeof MASCOTS)[number]

export function isMascot(value: string): value is Mascot {
  return (MASCOTS as readonly string[]).includes(value)
}
