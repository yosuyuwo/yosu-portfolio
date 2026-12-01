"use client"

import { useQuery } from "@tanstack/react-query"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

import {
  JUDGE_VOTE_WEIGHT,
  PART_LABELS,
  RANK_POINTS,
  SCORED_PARTS,
  type ScoredPart,
} from "@/lib/ciputra/champion"
import { useTRPC } from "@/lib/trpc/client"

import { Countdown } from "../../../_components/countdown"
import { FinePrint } from "../../../_components/fine-print"
import { Mascot } from "../../../_components/mascot"
import { StudentAvatar } from "../../../_components/student-avatar"
import { LIVE_QUERY_OPTIONS } from "../../../_lib/live-query"
import { PageHeader } from "@/app/(ciputra)/ciputra/_components/page-header"

const STEPS = [
  {
    title: "Pick your business",
    detail:
      "Take one of the business ideas below, or use a teammate's real business.",
  },
  {
    title: "Meet your buyer",
    detail:
      "Ask AI for 3 very different personas, pick one, and change a detail to match people you actually know.",
  },
  {
    title: "Check the market",
    detail:
      "Read real 2–3 star reviews on Shopee or Google Maps. Paste them into AI to group the complaints, and find the most common one nobody fixes.",
  },
  {
    title: "Check 3 competitors yourself",
    detail:
      "Open their stores and note each one's price, its promise in one line, and what buyers complain about.",
  },
  {
    title: "Write your position",
    detail:
      "Let AI interview you for the origin story, then write one line: For [persona] who [need], [brand] is the [product] that [difference], unlike [competitor].",
  },
  {
    title: "Swap test, submit, then pitch",
    detail:
      "Put a competitor's name in your line: if it still fits, sharpen the difference. Put it all on one page (Canva or a note in Files), then in Submit paste your best prompt and every chat link. In your 1-minute pitch, say which parts AI helped with.",
  },
] as const

const SCORING_HINTS: Record<ScoredPart, string> = {
  moodboard:
    "A clear buyer, a real gap, and a reason to pick you over competitors.",
  idea: "A sharp name and offer that's easy to remember.",
  pitch: "Clear, confident, convincing.",
  prompt:
    "Judges only: efficiency, info gained and accuracy, from your best prompt and chat links.",
}

const BUSINESS_IDEAS = [
  {
    title: "Kopi susu gerobak",
    detail:
      "A coffee cart near campus, Rp12–18 ribu a cup, busiest before 9 a.m.",
  },
  {
    title: "Thrift shop",
    detail:
      "Curated secondhand clothes sold through Instagram Live, Rp50–150 ribu.",
  },
  {
    title: "Sambal rumahan",
    detail: "Homemade sambal in jars, Rp25 ribu, ordered over WhatsApp.",
  },
  {
    title: "Nail studio",
    detail: "A one-room home studio, Rp80–200 ribu a set, booked through DMs.",
  },
  {
    title: "Laundry antar-jemput",
    detail:
      "Laundry by the kilo with pickup from kos rooms, Rp7 ribu per kg, two-day turnaround.",
  },
  {
    title: "Katering sehat mingguan",
    detail:
      "Weekly lunch boxes for office workers, Rp35 ribu a box, ordered by Sunday night.",
  },
  {
    title: "Foto produk UMKM",
    detail:
      "Product photos for small online sellers, Rp150 ribu for 10 photos, shot at home.",
  },
  {
    title: "Les bahasa Inggris SD",
    detail:
      "Small online English classes for primary school kids, Rp300 ribu a month.",
  },
] as const

export function HackathonBrief() {
  const trpc = useTRPC()
  const state = useQuery({
    ...trpc.ciputra.session.state.queryOptions(),
    ...LIVE_QUERY_OPTIONS,
  })
  const me = useQuery(trpc.ciputra.session.me.queryOptions())

  return (
    <div className="grid gap-6 md:grid-cols-[1fr_18rem] lg:grid-cols-[1fr_24rem] lg:gap-12">
      <section className="flex flex-col gap-6">
        <PageHeader
          title="Find the position for one brand"
          description="40 minutes as a team to meet your buyer, check the market and the competition, and say in one line why people should pick you. Here's the plan."
        />
        <ol className="flex flex-col gap-3">
          {STEPS.map((step, index) => (
            <li
              key={step.title}
              className="flex gap-4 rounded-xl border bg-card p-4"
            >
              <span className="flex size-8 shrink-0 items-center justify-center squircle bg-brand/15 text-sm font-semibold">
                {index + 1}
              </span>
              <div>
                <p className="font-medium">{step.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {step.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <div className="flex flex-col gap-3">
          <h2 className="font-serif text-xl font-normal tracking-[-0.025em]">
            Business ideas
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {BUSINESS_IDEAS.map((card) => (
              <li key={card.title} className="rounded-xl border bg-card p-4">
                <p className="font-medium">{card.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {card.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <Link
          href="/hackathon/files"
          className="inline-flex items-center gap-2 self-start text-sm font-medium text-brand underline-offset-4 hover:underline"
        >
          Start a note in Files <ArrowRight className="size-4" />
        </Link>
      </section>

      <aside className="flex flex-col gap-4 md:sticky md:top-20 md:self-start">
        <div className="rounded-2xl bg-primary p-5 text-primary-foreground">
          <p className="text-sm opacity-80">
            {state.data?.timerLabel ?? "Time left"}
          </p>
          {state.data?.timerEndsAt || state.data?.timerSeconds != null ? (
            <Countdown
              endsAt={state.data.timerEndsAt}
              pausedSeconds={state.data.timerSeconds}
              serverNow={state.data.serverNow}
              className="mt-1 block text-5xl"
            />
          ) : (
            <p className="mt-1 text-lg">The timer starts soon.</p>
          )}
          {state.data && !state.data.submissionsOpen && (
            <p className="mt-3 text-sm font-medium">Submissions are closed.</p>
          )}
        </div>
        <div className="rounded-2xl border bg-card p-5">
          <p className="font-serif text-2xl font-normal tracking-[-0.025em]">
            How the champion is picked
          </p>
          <dl className="mt-4 flex flex-col gap-3 text-sm">
            {SCORED_PARTS.map((part) => (
              <div key={part} className="flex gap-3">
                <dt className="w-20 shrink-0 font-mono font-semibold tabular-nums">
                  {RANK_POINTS[part].join("/")}
                </dt>
                <dd>
                  <span className="font-medium">{PART_LABELS[part]}</span>
                  <span className="text-muted-foreground">
                    {" "}
                    · {SCORING_HINTS[part]}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm text-muted-foreground">
            Each part ranks the teams and pays the top three, plus every quiz
            point your team earned during the slides. Classmates rate Idea,
            Positioning and Pitch. Yosua and your lecturer rate them too, and
            each of their ratings counts as {JUDGE_VOTE_WEIGHT} votes.
          </p>
          <p className="mt-3 border-t pt-3 text-sm">
            Prize: <span className="font-medium">Snacks</span>, and{" "}
            <span className="inline-flex flex-col align-top leading-tight">
              <span className="font-medium">a trip to Thailand</span>
              <FinePrint text="from Google Images" className="text-[7px]" />
            </span>
          </p>
        </div>
        {me.data && (
          <div className="rounded-2xl border bg-card p-5">
            <div className="flex items-center gap-3">
              <Mascot mascot={me.data.team.mascot} className="size-12" />
              <p className="font-serif text-2xl font-normal tracking-[-0.025em]">
                {me.data.team.name}
              </p>
            </div>
            <ul className="mt-4 flex flex-col gap-2">
              {me.data.teammates.map((mate) => (
                <li key={mate.id} className="flex items-center gap-2 text-sm">
                  <StudentAvatar
                    name={mate.name}
                    color={mate.color}
                    className="size-7 text-[11px]"
                  />
                  {mate.name}
                  {mate.id === me.data?.id && (
                    <span className="text-muted-foreground">(you)</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </aside>
    </div>
  )
}
