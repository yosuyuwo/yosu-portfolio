import {
  AccessibilityIcon,
  CableIcon,
  DatabaseIcon,
  type LucideIcon,
  MousePointerClickIcon,
  PenToolIcon,
} from "lucide-react"

import { StackIcon } from "@/components/stack/stack-icon"

const ICON_NAMES: Partial<Record<string, string>> = { nuqs: "Nuqs" }

// practices and standards, which have no brand mark of their own
const GENERIC_ICONS: Partial<Record<string, LucideIcon>> = {
  SQL: DatabaseIcon,
  "REST APIs": CableIcon,
  "UI Design": PenToolIcon,
  Prototyping: MousePointerClickIcon,
  Accessibility: AccessibilityIcon,
}

const LEARNING_SUFFIX = " (learning)"

// the résumé spells out detail in brackets that these lists have no room for
function shortName(skill: string): string {
  return skill.replace(/ \(.*\)$/, "")
}

export function Skill({ skill }: { skill: string }) {
  const name = shortName(skill)
  const isLearning = skill.endsWith(LEARNING_SUFFIX)
  const GenericIcon = GENERIC_ICONS[name]
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
      {GenericIcon ? (
        <GenericIcon
          aria-hidden
          className="size-3.5 shrink-0 text-muted-foreground"
        />
      ) : (
        <StackIcon name={ICON_NAMES[name] ?? name} />
      )}
      {name}
      {isLearning ? (
        <span className="text-muted-foreground">{LEARNING_SUFFIX.trim()}</span>
      ) : null}
    </span>
  )
}
