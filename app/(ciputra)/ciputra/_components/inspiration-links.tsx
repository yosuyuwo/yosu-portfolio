import { ArrowUpRight } from "lucide-react"

import { HANDOUT_SECTION_SCROLL } from "@/lib/ciputra/handout-sections"
import { INSPIRATION_GROUPS } from "@/lib/ciputra/inspiration"
import { cn } from "@/lib/utils"

export function InspirationLinks() {
  return (
    <section
      id="inspiration"
      className={cn("flex flex-col gap-6", HANDOUT_SECTION_SCROLL)}
    >
      <div className="flex flex-col gap-1">
        <h2 className="font-serif text-3xl font-normal tracking-[-0.025em]">
          Inspiration
        </h2>
        <p className="text-sm text-pretty text-muted-foreground">
          Find two or three sites whose feel fits your business, even from
          another industry. Note the theme, colours and style for the Feel line
          of your brief.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {INSPIRATION_GROUPS.map((group) => (
          <div
            key={group.id}
            className="flex flex-col gap-3 squircle-lg border bg-card p-6"
          >
            <h3 className="font-serif text-xl font-normal tracking-[-0.025em]">
              {group.title}
            </h3>
            <ul className="flex flex-col divide-y">
              {group.sites.map((site) => (
                <li key={site.href}>
                  <a
                    href={site.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-3 py-2.5"
                  >
                    <span className="flex flex-col">
                      <span className="font-semibold underline-offset-4 group-hover:underline">
                        {site.name}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {site.use}
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform duration-fast group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
