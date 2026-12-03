import type { AiGuide } from "@/lib/ciputra/ai-guides"
import { HANDOUT_SECTION_SCROLL } from "@/lib/ciputra/handout-sections"
import { cn } from "@/lib/utils"

export function AiGuideSection({ guide }: { guide: AiGuide }) {
  return (
    <section
      id={guide.id}
      className={cn("flex flex-col gap-6", HANDOUT_SECTION_SCROLL)}
    >
      <div className="flex flex-col gap-1">
        <h2 className="font-serif text-3xl font-normal tracking-[-0.025em]">
          {guide.title}
        </h2>
        <p className="text-sm text-pretty text-muted-foreground">
          {guide.description}
        </p>
      </div>
      <div className="flex max-w-3xl flex-col gap-2">
        <p className="text-lg text-pretty">{guide.meaning}</p>
        <p className="text-pretty text-muted-foreground italic">
          {guide.analogy}
        </p>
      </div>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <div className="flex flex-col gap-3 self-start squircle-lg border bg-card p-6">
          <h3 className="font-serif text-xl font-normal tracking-[-0.025em]">
            {guide.signsTitle}
          </h3>
          <ul className="flex flex-col divide-y">
            {guide.signs.map((sign) => (
              <li key={sign} className="py-2.5 text-sm text-pretty">
                {sign}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-4">
          <h3 className="font-serif text-xl font-normal tracking-[-0.025em]">
            {guide.tipsTitle}
          </h3>
          <dl className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
            {guide.tips.map((tip) => (
              <div
                key={tip.title}
                className="flex flex-col gap-1.5 border-t border-foreground/25 pt-3"
              >
                <dt className="font-semibold">{tip.title}</dt>
                <dd className="text-sm text-pretty text-muted-foreground">
                  {tip.text}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
