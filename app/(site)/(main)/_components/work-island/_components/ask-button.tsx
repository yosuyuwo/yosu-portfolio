"use client"

import { SparklesIcon } from "lucide-react"

import { loadChatPanel } from "@/app/_components/chat/_lib/load-chat-panel"
import { useChatPanel } from "@/app/_hooks/use-chat-panel"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const LABEL = "Ask about me"

export function AskButton() {
  const { setOpen } = useChatPanel()
  const preload = () => void loadChatPanel()

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            aria-label={LABEL}
            onClick={() => setOpen(true)}
            onPointerEnter={preload}
            onFocus={preload}
            className="bg-foreground/7 hover:bg-foreground/12 max-lg:size-9"
          />
        }
      >
        <SparklesIcon aria-hidden className="size-3.5" />
        <span className="max-lg:hidden">Ask</span>
      </TooltipTrigger>
      <TooltipContent side="bottom" sideOffset={12}>
        {LABEL}
      </TooltipContent>
    </Tooltip>
  )
}
