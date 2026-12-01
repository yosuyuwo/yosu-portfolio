import { StudentAvatar } from "../../../../../../_components/student-avatar"
import type { NoteVisitor } from "../_hooks/use-note-presence"

type Props = {
  visitors: readonly NoteVisitor[]
}

function typingLine(visitors: readonly NoteVisitor[]): string | null {
  const typing = visitors
    .filter((visitor) => visitor.isTyping)
    .map((visitor) => visitor.name)
  if (typing.length === 0) return null
  if (typing.length === 1) return `${typing[0]} is typing…`
  return `${typing.slice(0, -1).join(", ")} and ${typing[typing.length - 1]} are typing…`
}

export function PresenceBar({ visitors }: Props) {
  if (visitors.length === 0) {
    return <p className="text-xs text-muted-foreground">Only you are here.</p>
  }
  const typing = typingLine(visitors)
  return (
    <div className="flex items-center gap-3" aria-live="polite">
      <div className="flex -space-x-2">
        {visitors.map((visitor) => (
          <StudentAvatar
            key={visitor.studentId}
            name={visitor.name}
            color={visitor.color}
            className={visitor.isTyping ? "ring-brand" : undefined}
          />
        ))}
      </div>
      <p className="text-xs text-muted-foreground">
        {typing ??
          `${visitors.map((visitor) => visitor.name).join(", ")} also here`}
      </p>
    </div>
  )
}
