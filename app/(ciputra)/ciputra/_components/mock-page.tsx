import type { MockPage as MockPageData, MockSection } from "@/lib/ciputra/deck"
import { cn } from "@/lib/utils"

const BOTTOM_FADE = {
  maskImage: "linear-gradient(to bottom, black 88%, transparent)",
  WebkitMaskImage: "linear-gradient(to bottom, black 88%, transparent)",
}

type Props = { page: MockPageData; className?: string }

export function MockPage({ page, className }: Props) {
  return (
    <figure
      aria-label={`Halaman ${page.brand}`}
      className={cn(
        "@container flex h-full min-h-0 flex-col overflow-hidden squircle-lg border border-foreground/20 bg-white text-[#1e1b4b]",
        className
      )}
    >
      <div className="flex shrink-0 items-center gap-[1.4cqw] bg-[#e7e5e4] px-[3cqw] py-[1.8cqw]">
        {["#f87171", "#fbbf24", "#4ade80"].map((color) => (
          <span
            key={color}
            className="size-[1.8cqw] rounded-full"
            style={{ backgroundColor: color }}
          />
        ))}
      </div>
      <div style={BOTTOM_FADE} className="flex min-h-0 flex-1 flex-col">
        <nav className="flex shrink-0 items-center justify-between gap-[2cqw] px-[4cqw] py-[2.6cqw]">
          <span className="text-[4cqw] font-extrabold tracking-[-0.03em] text-[#7c3aed]">
            {page.brand}
          </span>
          <span className="flex flex-wrap justify-end gap-x-[2.2cqw] text-[2.4cqw] text-[#57534e]">
            {page.nav.map((link) => (
              <span key={link}>{link}</span>
            ))}
          </span>
        </nav>
        <header className="flex shrink-0 flex-col items-center gap-[1.6cqw] bg-gradient-to-br from-[#7c3aed] to-[#db2777] px-[6cqw] py-[7cqw] text-center text-white">
          <span className="text-[6.4cqw] leading-[1.05] font-extrabold tracking-[-0.03em]">
            {page.hero.title}
          </span>
          <span className="text-[2.8cqw] opacity-85">{page.hero.text}</span>
          {page.hero.button && <MockButton label={page.hero.button} />}
        </header>
        {page.sections.map((section) => (
          <MockBand key={section.title} section={section} />
        ))}
        <footer className="mt-auto shrink-0 bg-[#1e1b4b] px-[4cqw] py-[2.6cqw] text-center text-[2.2cqw] text-white/70">
          {page.footer}
        </footer>
      </div>
    </figure>
  )
}

function MockButton({ label }: { label: string }) {
  return (
    <span className="squircle bg-[#facc15] px-[4cqw] py-[1.6cqw] text-[2.8cqw] font-bold text-[#1e1b4b]">
      {label}
    </span>
  )
}

function MockBand({ section }: { section: MockSection }) {
  return (
    <section className="flex shrink-0 flex-col items-center gap-[1.8cqw] px-[4cqw] py-[3.6cqw] text-center odd:bg-[#f5f3ff]">
      <span className="text-[3.6cqw] font-extrabold tracking-[-0.02em]">
        {section.title}
      </span>
      {section.text && (
        <span className="text-[2.6cqw] text-[#57534e]">{section.text}</span>
      )}
      {section.cards && (
        <span className="grid w-full grid-cols-3 gap-[2cqw]">
          {section.cards.map((card) => (
            <span
              key={card}
              className="flex flex-col items-center gap-[1cqw] squircle bg-white px-[1.4cqw] py-[2.4cqw] text-[2.4cqw] font-semibold shadow-sm"
            >
              <span className="size-[4cqw] rounded-full bg-[#ede9fe]" />
              {card}
            </span>
          ))}
        </span>
      )}
      {section.tiles && (
        <span className="grid w-full grid-cols-4 gap-[1.4cqw]">
          {Array.from({ length: section.tiles }, (_, index) => (
            <span key={index} className="aspect-square squircle bg-[#d6d3d1]" />
          ))}
        </span>
      )}
      {section.button && <MockButton label={section.button} />}
    </section>
  )
}
