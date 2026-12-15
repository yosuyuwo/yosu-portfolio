"use client"

// PROTOTYPE: per-work questions that open the chat and send.

import { MessageCircleIcon } from "lucide-react"

import { useChatPanel, useChatSession } from "@/app/_hooks/use-chat-panel"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function AskSuggestions({
  questions,
  heading,
  className,
}: {
  questions: readonly string[]
  heading: string
  className?: string
}) {
  const { setOpen } = useChatPanel()
  const { send } = useChatSession()

  function handleAsk(question: string) {
    setOpen(true)
    send(question)
  }

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <p className="font-serif text-2xl leading-tight tracking-[-0.02em]">
        {heading}
      </p>
      <ul className="flex flex-wrap gap-2">
        {questions.map((question) => (
          <li key={question}>
            <Button
              type="button"
              variant="outline"
              onClick={() => handleAsk(question)}
              className="h-auto py-2 text-left whitespace-normal"
            >
              <MessageCircleIcon aria-hidden className="size-4 shrink-0" />
              {question}
            </Button>
          </li>
        ))}
      </ul>
    </div>
  )
}
