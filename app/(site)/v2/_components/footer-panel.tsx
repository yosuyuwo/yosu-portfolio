"use client"

// the last panel, read in one path: the invitation, what I do, how to reach me, then the portrait and the name it belongs to.

import { Suspense } from "react"

import { loadChatPanel } from "@/app/_components/chat/_lib/load-chat-panel"
import { useChatPanel } from "@/app/_hooks/use-chat-panel"
import { useContactDialog } from "@/app/_hooks/use-contact-dialog"
import { CONTACT_CTA } from "@/app/_lib/copy"
import { Button } from "@/components/ui/button"
import { CONTACT_EMAIL, CONTACT_MAILTO } from "@/lib/site-content"

import { SHORT_STATEMENT } from "../_lib/copy"
import { LazyFooterDither } from "../_lib/lazy-panels"
import { OUTSIDE_LINKS } from "../_lib/links"

function Invitation() {
  const { setOpen: setContactOpen } = useContactDialog()
  const { setOpen: setChatOpen } = useChatPanel()
  return (
    <div className="flex flex-col items-start">
      <h2 className="-ml-[0.04em] font-serif text-[clamp(3rem,13vw,5rem)] leading-[0.95] font-normal tracking-[-0.04em] whitespace-nowrap lg:text-[min(6vw,12vh)]">
        {CONTACT_CTA.lead} <em>{CONTACT_CTA.emphasis}</em>
      </h2>
      <p className="mt-4 max-w-[24em] text-base leading-relaxed text-pretty text-foreground/85 lg:mt-[min(1.5rem,3vh)] lg:text-lg">
        {SHORT_STATEMENT}
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-4 lg:mt-[min(2.25rem,4vh)]">
        <Button
          type="button"
          onClick={() => setContactOpen(true)}
          className="h-12 px-5 text-base"
        >
          Get in touch
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => setChatOpen(true)}
          onPointerEnter={() => void loadChatPanel()}
          onFocus={() => void loadChatPanel()}
          className="h-12 px-5 text-base"
        >
          Ask about me
        </Button>
        <a
          href={CONTACT_MAILTO}
          className="text-base underline decoration-foreground/40 decoration-1 underline-offset-4 transition-[text-decoration-color] duration-fast outline-none hover:decoration-foreground focus-visible:decoration-foreground sm:ml-2"
        >
          {CONTACT_EMAIL}
        </a>
      </div>
    </div>
  )
}

function Links() {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-foreground/85">
      {OUTSIDE_LINKS.map((link) => (
        <li key={link.id}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-fast outline-none hover:text-foreground focus-visible:text-foreground"
          >
            {link.label} ↗
          </a>
        </li>
      ))}
    </ul>
  )
}

export function FooterPanel({ isNear }: { isNear: boolean }) {
  return (
    <footer
      data-site-footer
      className="h-full touch-pan-y overflow-y-auto overscroll-contain bg-background text-foreground slide-brand"
    >
      <div className="relative flex min-h-full flex-col">
        {isNear ? (
          <Suspense>
            <LazyFooterDither
              className="absolute inset-0"
              portraitClassName="absolute bottom-[9vw] left-1/2 h-[clamp(13rem,calc(100svh-29rem),26rem)] -translate-x-1/2 md:h-[min(52svh,70vw)] lg:bottom-[7vw] lg:left-[70%] lg:h-[min(76vh,52vw)]"
            />
          </Suspense>
        ) : null}
        <div className="pointer-events-none relative flex flex-col gap-6 px-4 pt-[max(5.5rem,12svh)] md:px-8 lg:flex-1 lg:justify-between lg:pt-[min(10rem,17vh)] [&_:is(a,button)]:pointer-events-auto">
          <Invitation />
          <Links />
        </div>
        {/* keeps the portrait and the name clear of the text above on short screens */}
        <div aria-hidden className="h-[calc(13rem+6vw)] shrink-0 lg:h-[13vw]" />
      </div>
    </footer>
  )
}
