"use client"

import { MessageCircleIcon } from "lucide-react"

import { useChatPanel, useChatSession } from "@/app/_hooks/use-chat-panel"
import { Button } from "@/components/ui/button"

export function AskHow({ question }: { question: string }) {
  const { setOpen } = useChatPanel()
  const { send } = useChatSession()

  function handleAsk() {
    setOpen(true)
    send(question)
  }

  return (
    <Button
      type="button"
      variant="outline"
      onClick={handleAsk}
      className="h-auto self-start py-2 text-left whitespace-normal"
    >
      <MessageCircleIcon aria-hidden className="size-4 shrink-0" />
      Ask me how
    </Button>
  )
}
