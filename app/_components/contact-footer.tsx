"use client"

import { usePathname } from "next/navigation"

import { useContactDialog } from "@/app/_hooks/use-contact-dialog"
import {
  CONTACT_EMAIL,
  FOOTER_COPYRIGHT_NAME,
  RESUME_FILE,
  SITE_SOCIALS,
} from "@/lib/site-content"
import { cn } from "@/lib/utils"

import { CONTACT_CTA, FOOTER_BACK, INTRO } from "@/app/_lib/copy"
import { WORK_HOME_PATH, workSlugFromPath } from "@/app/_lib/nav"
import { CONTENT_COLUMN, CONTENT_GRID, RAIL_GRID } from "@/app/_lib/page-grid"
import { ContactDialog } from "./contact-dialog"
import { FooterDither } from "./footer-dither"
import { LocalTime } from "./local-time"
import { ThemeToggle } from "./theme-toggle"
import { TransitionLink } from "./transition-link"

const META_CLASS = "font-mono text-[11px] tracking-[0.12em] uppercase"
const MUTED_CLASS = "text-muted-foreground max-lg:text-background/60"
const LINK_CLASS = "transition-colors duration-fast hover:text-brand"

const COPYRIGHT = `© ${new Date().getFullYear()} ${FOOTER_COPYRIGHT_NAME}`

function useIsWorkPage(): boolean {
  return workSlugFromPath(usePathname()) !== null
}

function ClockOrHome() {
  if (!useIsWorkPage()) return <LocalTime />
  return (
    <TransitionLink
      href={WORK_HOME_PATH}
      className={cn("justify-self-start", LINK_CLASS)}
    >
      {FOOTER_BACK.work}
    </TransitionLink>
  )
}

// on desktop the sticky sidebar already shows these, right above the footer
function MobileMeta() {
  const { setOpen } = useContactDialog()

  return (
    <div className={cn("grid gap-5 lg:hidden", META_CLASS, MUTED_CLASS)}>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn("flex items-center gap-2 text-left", LINK_CLASS)}
      >
        <span className="size-1.5 rounded-full bg-brand" />
        {INTRO.availability}
      </button>
      <ul className="flex flex-wrap gap-x-5 gap-y-2">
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
      <div className="flex justify-between gap-4">
        <ClockOrHome />
        <span>{COPYRIGHT}</span>
      </div>
    </div>
  )
}

// work pages hide the sidebar and its theme toggle, so the footer carries it there
function FooterLabel() {
  const isWorkPage = useIsWorkPage()
  const className = cn(
    "self-start justify-self-start md:col-span-3",
    META_CLASS,
    MUTED_CLASS,
    LINK_CLASS
  )

  if (isWorkPage) return <ThemeToggle className={className} />
  return (
    <TransitionLink href="#top" className={className}>
      {FOOTER_BACK.home}
    </TransitionLink>
  )
}

export function ContactFooter() {
  const { setOpen } = useContactDialog()
  return (
    <footer
      data-site-footer
      id="contact"
      className={cn(
        "overflow-hidden max-lg:bg-foreground max-lg:text-background max-lg:[--brand:var(--brand-inverse)]",
        RAIL_GRID
      )}
    >
      <div
        className={cn(
          "hidden content-start gap-1.5 px-7 pt-20 lg:grid",
          META_CLASS,
          MUTED_CLASS
        )}
      >
        <p>{COPYRIGHT}</p>
        <ClockOrHome />
      </div>

      <div className={cn(CONTENT_COLUMN, "pt-14 lg:pt-0")}>
        <div
          className={cn(
            CONTENT_GRID,
            "gap-y-8 lg:border-t lg:border-border lg:pt-20"
          )}
        >
          <FooterLabel />
          <div className="grid content-start gap-6 md:col-span-9 md:grid-cols-9">
            <p
              className={cn(
                "text-sm leading-relaxed md:col-span-4",
                MUTED_CLASS
              )}
            >
              {CONTACT_CTA.note}
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className={cn("text-sm md:col-span-3", LINK_CLASS)}
            >
              {CONTACT_EMAIL}
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="justify-self-start text-sm underline decoration-current/30 underline-offset-4 transition-colors duration-fast hover:text-brand hover:decoration-brand md:col-span-2 md:justify-self-end"
            >
              Get in touch ↗
            </button>
          </div>
          <MobileMeta />
        </div>
      </div>

      <FooterDither />

      <ContactDialog />
    </footer>
  )
}
