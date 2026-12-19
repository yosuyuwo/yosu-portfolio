"use client"

import { usePathname } from "next/navigation"

import { loadChatPanel } from "@/app/_components/chat/_lib/load-chat-panel"
import { LogoMark } from "@/app/_components/logo-mark"
import { TransitionLink } from "@/app/_components/transition-link"
import { useChatPanel } from "@/app/_hooks/use-chat-panel"
import { WORK_HOME_PATH, workSlugFromPath } from "@/app/_lib/nav"
import type { WorkLink } from "@/app/_lib/work-link"
import { RESUME_FILE, SITE_NAME } from "@/lib/site-content"
import { cn } from "@/lib/utils"

import { MobileMenu } from "./_components/mobile-menu"

const LINK_CLASS =
  "transition-colors duration-fast hover:text-brand focus-visible:text-brand focus-visible:outline-none"

export function TopBar({ works }: { works: readonly WorkLink[] }) {
  const pathname = usePathname()
  const homeHref = workSlugFromPath(pathname) ? WORK_HOME_PATH : "/"
  const { setOpen: setChatOpen } = useChatPanel()

  return (
    <header
      data-topbar
      className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md lg:hidden"
    >
      <div className="flex h-14 items-center justify-between gap-6 px-4 font-mono text-[11px] tracking-[0.12em] uppercase">
        <TransitionLink
          href={pathname === homeHref ? "#top" : homeHref}
          className={cn("flex items-center gap-2.5", LINK_CLASS)}
        >
          <LogoMark className="h-4 text-current" />
          <span className="max-[374px]:sr-only">{SITE_NAME}</span>
        </TransitionLink>

        <nav aria-label="Main" className="flex items-center gap-5">
          <a
            href={RESUME_FILE.href}
            target="_blank"
            rel="noopener noreferrer"
            className={LINK_CLASS}
          >
            CV ↗
          </a>
          <button
            type="button"
            aria-label="Ask about me"
            onClick={() => setChatOpen(true)}
            onPointerDown={() => void loadChatPanel()}
            className={cn("cursor-pointer uppercase", LINK_CLASS)}
          >
            Ask
          </button>
          <MobileMenu works={works} triggerClassName={LINK_CLASS} />
        </nav>
      </div>
    </header>
  )
}
