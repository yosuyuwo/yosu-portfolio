import type { ReactNode } from "react"

import {
  cheatsheetPath,
  DOWNLOAD_SLIDES_FILE_PATH,
} from "@/lib/ciputra/handout"
import { SKILL_STEPS, stepSkills } from "@/lib/ciputra/skills"
import { requireRequestSite } from "@/server/ciputra/site"

import { DownloadCard, DownloadLink } from "./download-card"
import { SkillCard } from "./skill-card"

function SlidesCard() {
  return (
    <DownloadCard
      title="Presentation"
      description="Every slide from today, with the quiz answers. Hackathon slides left out."
    >
      <DownloadLink href={DOWNLOAD_SLIDES_FILE_PATH}>Slides PDF</DownloadLink>
    </DownloadCard>
  )
}

function Skills() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-1">
        <h2 className="font-serif text-3xl font-normal tracking-[-0.025em]">
          Skills
        </h2>
        <p className="text-sm text-pretty text-muted-foreground">
          Fill in the [brackets], then save it in Gemini under Settings, Skills.
          No Skills there yet? Copy it into the start of a new chat instead.
        </p>
      </div>
      {SKILL_STEPS.map((step) => (
        <section key={step.id} className="flex flex-col gap-3">
          <div className="flex flex-col gap-0.5">
            <h3 className="font-serif text-xl font-normal tracking-[-0.025em]">
              {step.title}
            </h3>
            <p className="text-sm text-pretty text-muted-foreground">
              {step.description}
            </p>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            {stepSkills(step.id).map((skill) => (
              <SkillCard key={skill.id} skill={skill} />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

export async function HandoutDownloads({ summary }: { summary: ReactNode }) {
  const site = await requireRequestSite()
  if (site === "uc") {
    return (
      <div className="flex flex-col gap-10">
        <Skills />
        <div className="grid gap-4 md:grid-cols-2">
          <SlidesCard />
          {summary}
        </div>
      </div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <SlidesCard />
      <DownloadCard
        title="4D Framework cheatsheet"
        description="Delegation, Description, Discernment and Diligence on one page, plus the prompt formula."
      >
        <DownloadLink href={cheatsheetPath("id")}>Bahasa</DownloadLink>
        <DownloadLink href={cheatsheetPath("en")} variant="outline">
          English
        </DownloadLink>
      </DownloadCard>
      {summary}
    </div>
  )
}
