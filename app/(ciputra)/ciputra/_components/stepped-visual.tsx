import { steppedNote, type SteppedBlock } from "@/lib/ciputra/deck"

import { ChatAppMock } from "./chat-app-mock"
import { ChatWindow } from "./chat-window"
import { ContextMeter } from "./context-meter"

type Props = {
  block: SteppedBlock
  revealed?: number
  isStage?: boolean
  className?: string
}

export function SteppedVisual({ block, ...rest }: Props) {
  if (block.kind === "app") return <ChatAppMock block={block} {...rest} />
  if (block.kind === "context") return <ContextMeter block={block} {...rest} />
  return <ChatWindow block={block} {...rest} />
}

export function SteppedNote({
  block,
  revealed = Number.POSITIVE_INFINITY,
  className,
}: Omit<Props, "isStage">) {
  const note = steppedNote(block, revealed)
  if (!note) return null
  return (
    <p key={note} className={className}>
      {note}
    </p>
  )
}
