import { HANDOUT_SECTION_SCROLL } from "@/lib/ciputra/handout-sections"
import { PROMPT_EXAMPLES, PROMPT_PARTS } from "@/lib/ciputra/prompt-guide"
import { cn } from "@/lib/utils"

import { CopyCard } from "./copy-card"

export function PromptGuide() {
  return (
    <section
      id="prompting"
      className={cn("flex flex-col gap-6", HANDOUT_SECTION_SCROLL)}
    >
      <div className="flex flex-col gap-1">
        <h2 className="font-serif text-3xl font-normal tracking-[-0.025em]">
          Structured prompting
        </h2>
        <p className="text-sm text-pretty text-muted-foreground">
          Four parts in one message. The more specific each part, the less you
          fix afterwards.
        </p>
      </div>
      <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PROMPT_PARTS.map((part) => (
          <div
            key={part.label}
            className="flex flex-col gap-1.5 border-t border-foreground/25 pt-3"
          >
            <dt className="font-serif text-xl tracking-[-0.025em]">
              {part.label}
            </dt>
            <dd className="text-sm text-pretty">{part.text}</dd>
            <dd className="text-sm text-pretty text-muted-foreground italic">
              {part.example}
            </dd>
          </div>
        ))}
      </dl>
      <div className="grid gap-4">
        {PROMPT_EXAMPLES.map((example) => (
          <CopyCard key={example.name} item={example} />
        ))}
      </div>
    </section>
  )
}
