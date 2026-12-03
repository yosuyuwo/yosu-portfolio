import { CHEATSHEET_GROUPS } from "@/lib/ciputra/cheatsheet"
import { HANDOUT_SECTION_SCROLL } from "@/lib/ciputra/handout-sections"
import { cn } from "@/lib/utils"

export function Cheatsheet() {
  return (
    <section
      id="cheatsheet"
      className={cn("flex flex-col gap-6", HANDOUT_SECTION_SCROLL)}
    >
      <div className="flex flex-col gap-1">
        <h2 className="font-serif text-3xl font-normal tracking-[-0.025em]">
          Cheatsheet
        </h2>
        <p className="text-sm text-pretty text-muted-foreground">
          The words from today. The AI uses the same ones, so they work in your
          prompts too.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {CHEATSHEET_GROUPS.map((group) => (
          <div
            key={group.id}
            className="flex flex-col gap-3 squircle-lg border bg-card p-6"
          >
            <h3 className="font-serif text-xl font-normal tracking-[-0.025em]">
              {group.title}
            </h3>
            <dl className="flex flex-col divide-y">
              {group.terms.map((item) => (
                <div
                  key={item.term}
                  className="grid gap-1 py-2.5 sm:grid-cols-[9rem_1fr] sm:gap-4"
                >
                  <dt className="font-semibold">{item.term}</dt>
                  <dd className="text-sm text-pretty text-muted-foreground">
                    {item.meaning}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </section>
  )
}
