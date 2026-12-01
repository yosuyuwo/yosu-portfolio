import type { ReactNode } from "react"

import { SITE_NAME } from "@/lib/site-content"
import { SITE_URL } from "@/lib/site-url"

import { BrandLockup } from "./brand-lockup"
import { WelcomeReveal } from "./welcome-reveal"

type Props = {
  title: ReactNode
  description: string
  children: ReactNode
}

export function WelcomeShell({ title, description, children }: Props) {
  return (
    <WelcomeReveal className="mx-auto flex min-h-dvh w-full max-w-md flex-col gap-10 px-5 py-10">
      <a
        data-welcome
        href={SITE_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={SITE_NAME}
        className="self-start transition-colors duration-fast hover:text-brand"
      >
        <BrandLockup />
      </a>
      <div className="flex flex-1 flex-col justify-center gap-8">
        <header className="flex flex-col gap-3">
          <h1
            data-welcome
            className="font-serif text-5xl leading-[1.05] font-normal tracking-[-0.025em] text-balance"
          >
            {title}
          </h1>
          <p data-welcome className="text-base text-muted-foreground">
            {description}
          </p>
        </header>
        <div data-welcome>{children}</div>
      </div>
      <footer
        data-welcome
        className="text-center text-xs text-muted-foreground"
      >
        Prepared by {SITE_NAME}
      </footer>
    </WelcomeReveal>
  )
}
