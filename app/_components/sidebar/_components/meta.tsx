"use client"

import { loadChatPanel } from "@/app/_components/chat/_lib/load-chat-panel"
import { useChatPanel } from "@/app/_hooks/use-chat-panel"
import { ThemeToggle } from "@/app/_components/theme-toggle"
import { useContactDialog } from "@/app/_hooks/use-contact-dialog"
import { INTRO } from "@/app/_lib/copy"
import { RESUME_FILE, SITE_SOCIALS } from "@/lib/site-content"
import { cn } from "@/lib/utils"

import { LINK_CLASS, META_CLASS } from "../_lib/link-class"

export function Meta() {
  const { setOpen } = useContactDialog()
  const { setOpen: setChatOpen } = useChatPanel()

  return (
    <div
      data-enter
      className={cn("flex flex-col gap-5 text-muted-foreground", META_CLASS)}
    >
      <ThemeToggle className={LINK_CLASS} />

      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          "flex items-center gap-2 text-left whitespace-nowrap",
          LINK_CLASS
        )}
      >
        <span className="relative flex size-1.5 shrink-0">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-70 motion-reduce:hidden" />
          <span className="relative inline-flex size-1.5 rounded-full bg-brand" />
        </span>
        {INTRO.availability}
      </button>

      <ul className="flex flex-col gap-1.5">
        <li>
          <a
            href={RESUME_FILE.href}
            target="_blank"
            rel="noopener noreferrer"
            className={LINK_CLASS}
          >
            CV ↗
          </a>
        </li>
        {SITE_SOCIALS.filter((s) => s.id !== "email").map((social) => (
          <li key={social.id}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className={LINK_CLASS}
            >
              {social.label} ↗
            </a>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={() => setChatOpen(true)}
        onPointerEnter={() => void loadChatPanel()}
        onFocus={() => void loadChatPanel()}
        className={cn("cursor-pointer text-left uppercase", LINK_CLASS)}
      >
        Ask about me
      </button>
    </div>
  )
}
