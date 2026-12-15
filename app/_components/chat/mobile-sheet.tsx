"use client"

import dynamic from "next/dynamic"
import { useRef } from "react"
import { usePathname } from "next/navigation"

import { CHAT_COPY } from "@/app/_components/chat/_lib/copy"
import { loadChatPanel } from "@/app/_components/chat/_lib/load-chat-panel"
import { useChatPanel } from "@/app/_hooks/use-chat-panel"
import { workSlugFromPath } from "@/app/_lib/nav"
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet"
import { useIsMobile } from "@/hooks/use-mobile"

// Tailwind's lg: below it the sidebar, which hosts the desktop chat, is hidden
const SIDEBAR_MIN_WIDTH = 1024

const ChatPanel = dynamic(() => loadChatPanel().then((m) => m.ChatPanel))

export function ChatSheet() {
  const { isOpen, setOpen } = useChatPanel()
  const isMobile = useIsMobile(SIDEBAR_MIN_WIDTH)
  const hasNoSidebar = workSlugFromPath(usePathname()) !== null
  const inputRef = useRef<HTMLTextAreaElement>(null)

  return (
    <Sheet open={isOpen && (isMobile || hasNoSidebar)} onOpenChange={setOpen}>
      <SheetContent
        initialFocus={inputRef}
        className="gap-0 p-0 data-[side=right]:w-full data-[side=right]:sm:max-w-md"
      >
        <SheetTitle className="sr-only">{CHAT_COPY.title}</SheetTitle>
        <ChatPanel inputRef={inputRef} />
      </SheetContent>
    </Sheet>
  )
}
