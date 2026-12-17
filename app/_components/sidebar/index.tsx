"use client"

import { usePathname } from "next/navigation"
import { useLayoutEffect, useRef } from "react"
import gsap from "gsap"

import dynamic from "next/dynamic"

import { loadChatPanel } from "@/app/_components/chat/_lib/load-chat-panel"
import { useActiveSection } from "@/app/_hooks/use-active-section"
import { useChatPanel } from "@/app/_hooks/use-chat-panel"
import { workSlugFromPath } from "@/app/_lib/nav"
import type { WorkLink } from "@/app/_lib/work-link"

import { Brand } from "./_components/brand"
import { Meta } from "./_components/meta"
import { NavSerif } from "./_components/nav-serif"
import { useSidebarSwap } from "./_hooks/use-sidebar-swap"

const ChatPanel = dynamic(() => loadChatPanel().then((m) => m.ChatPanel))

// work pages drop the sidebar; coming back from one, it slides in from where it left
function useReturnSlide(isWorkPage: boolean) {
  const asideRef = useRef<HTMLElement>(null)
  const wasWorkPageRef = useRef(isWorkPage)

  useLayoutEffect(() => {
    const wasWorkPage = wasWorkPageRef.current
    wasWorkPageRef.current = isWorkPage
    const aside = asideRef.current
    if (isWorkPage || !wasWorkPage || !aside) return
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(aside, {
        xPercent: -100,
        autoAlpha: 0,
        duration: 0.8,
        ease: "expo.out",
        delay: 0.1,
        clearProps: "transform,opacity,visibility",
      })
    })
    return () => mm.revert()
  }, [isWorkPage])

  return asideRef
}

export function Sidebar({ works }: { works: readonly WorkLink[] }) {
  const pathname = usePathname()
  const active = useActiveSection(pathname)
  const isHome = pathname === "/"
  const { isOpen, setOpen } = useChatPanel()
  const navRef = useRef<HTMLDivElement>(null)
  const chatRef = useRef<HTMLDivElement>(null)
  const { close } = useSidebarSwap({ isOpen, setOpen, navRef, chatRef })
  const isWorkPage = workSlugFromPath(pathname) !== null
  const asideRef = useReturnSlide(isWorkPage)

  if (isWorkPage) return null

  return (
    <aside
      ref={asideRef}
      data-sidebar
      className="sticky top-0 hidden h-svh min-w-0 flex-col lg:flex"
    >
      <div
        ref={navRef}
        inert={isOpen}
        className="flex min-h-0 flex-1 flex-col px-7 py-7"
      >
        <Brand isHome={isHome} />
        <nav aria-label="Main" className="my-auto py-12">
          <NavSerif
            active={active}
            isHome={isHome}
            works={works}
            currentSlug={workSlugFromPath(pathname)}
          />
        </nav>
        <Meta />
      </div>
      {isOpen && (
        <div
          ref={chatRef}
          className="absolute inset-0 z-10 flex flex-col border-r border-border bg-background"
        >
          <ChatPanel onClose={close} />
        </div>
      )}
    </aside>
  )
}
