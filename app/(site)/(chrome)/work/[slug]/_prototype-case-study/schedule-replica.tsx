"use client"

// PROTOTYPE: Elevate's schedule page rebuilt as a hero visual: sessions enter, spots get booked. Nothing is clickable.

import { useEffect, useRef, useState } from "react"
import { Anton, Hanken_Grotesk } from "next/font/google"
import gsap from "gsap"

import { cn } from "@/lib/utils"

const anton = Anton({ weight: "400", subsets: ["latin"] })
const hanken = Hanken_Grotesk({ subsets: ["latin"] })

type Level = "Beginner" | "Intermediate" | "Advanced"

type Session = {
  id: string
  time: string
  minutes: number
  name: string
  level: Level
  instructor: string
  left: number
}

type ScheduleEvent =
  { kind: "book"; id: string } | { kind: "add"; day: number; session: Session }

const DAYS: Session[][] = [
  [
    {
      id: "a",
      time: "16:00",
      minutes: 50,
      name: "Megaformer Basics",
      level: "Beginner",
      instructor: "Sarah Mitchell",
      left: 5,
    },
  ],
  [
    {
      id: "b",
      time: "15:00",
      minutes: 50,
      name: "Megaformer Basics",
      level: "Beginner",
      instructor: "Emma Rodriguez",
      left: 3,
    },
    {
      id: "c",
      time: "17:00",
      minutes: 45,
      name: "Mat Pilates Flow",
      level: "Beginner",
      instructor: "Jessica Parker",
      left: 4,
    },
    {
      id: "d",
      time: "18:30",
      minutes: 45,
      name: "Cardio Blast",
      level: "Intermediate",
      instructor: "Sarah Mitchell",
      left: 1,
    },
  ],
  [
    {
      id: "e",
      time: "07:00",
      minutes: 50,
      name: "Power Megaformer",
      level: "Advanced",
      instructor: "David Thompson",
      left: 2,
    },
    {
      id: "f",
      time: "09:30",
      minutes: 50,
      name: "Full Body Burn",
      level: "Intermediate",
      instructor: "Michael Chen",
      left: 2,
    },
  ],
  [
    {
      id: "g",
      time: "06:30",
      minutes: 40,
      name: "Stretch & Recovery",
      level: "Beginner",
      instructor: "Emma Rodriguez",
      left: 6,
    },
  ],
]

const EVENTS: ScheduleEvent[] = [
  { kind: "book", id: "d" },
  {
    kind: "add",
    day: 0,
    session: {
      id: "h",
      time: "19:00",
      minutes: 45,
      name: "Cardio Fusion",
      level: "Intermediate",
      instructor: "Michael Chen",
      left: 6,
    },
  },
  { kind: "book", id: "b" },
  { kind: "book", id: "a" },
  {
    kind: "add",
    day: 3,
    session: {
      id: "i",
      time: "18:00",
      minutes: 50,
      name: "Reformer Pilates",
      level: "Intermediate",
      instructor: "Jessica Parker",
      left: 5,
    },
  },
  { kind: "book", id: "e" },
  { kind: "book", id: "h" },
  {
    kind: "add",
    day: 2,
    session: {
      id: "j",
      time: "18:30",
      minutes: 50,
      name: "Megaformer Basics",
      level: "Beginner",
      instructor: "Sarah Mitchell",
      left: 4,
    },
  },
  { kind: "book", id: "e" },
  { kind: "book", id: "c" },
]

const FIRST_EVENT_MS = 2400
const EVENT_GAP_MS = 1700

function applyEvents(events: ScheduleEvent[]): Session[][] {
  return events.reduce<Session[][]>(
    (days, event) =>
      event.kind === "add"
        ? days.map((sessions, i) =>
            i === event.day
              ? [...sessions, event.session].sort((x, y) =>
                  x.time.localeCompare(y.time)
                )
              : sessions
          )
        : days.map((sessions) =>
            sessions.map((s) =>
              s.id === event.id ? { ...s, left: Math.max(0, s.left - 1) } : s
            )
          ),
    DAYS
  )
}

let lastStep = 0
let handoffStep: number | null = null

// called by the "next project" teaser so the incoming hero picks up where the teaser left off
export function beginReplicaHandoff(): void {
  handoffStep = lastStep
}

function useBookingScript(isRunning: boolean, startStep: number): number {
  const [step, setStep] = useState(startStep)

  useEffect(() => {
    lastStep = step
    if (!isRunning || step >= EVENTS.length) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = setTimeout(
      () => setStep((s) => s + 1),
      step === 0 ? FIRST_EVENT_MS : EVENT_GAP_MS
    )
    return () => clearTimeout(id)
  }, [isRunning, step])

  return step
}

function useInViewOnce<T extends HTMLElement>(ref: React.RefObject<T | null>) {
  const [isInView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setInView(true)
        observer.disconnect()
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref])

  return isInView
}

function idsShownBy(step: number): Set<string> {
  const added = EVENTS.slice(0, step).flatMap((e) =>
    e.kind === "add" ? [e.session.id] : []
  )
  return new Set([...DAYS.flat().map((s) => s.id), ...added])
}

const NO_MOTION_PREF = "(prefers-reduced-motion: no-preference)"

function useEnterOnMount<T extends HTMLElement>(
  shouldEnter: boolean,
  from: gsap.TweenVars
) {
  const ref = useRef<T>(null)
  const shouldEnterRef = useRef(shouldEnter)
  const fromRef = useRef(from)

  useEffect(() => {
    if (!shouldEnterRef.current || !ref.current) return
    const el = ref.current
    const mm = gsap.matchMedia()
    mm.add(NO_MOTION_PREF, () => {
      gsap.from(el, { ...fromRef.current, ease: "expo.out" })
    })
    return () => mm.revert()
  }, [])

  return ref
}

function Pop({ children, isLive }: { children: string; isLive: boolean }) {
  const ref = useEnterOnMount<HTMLSpanElement>(isLive, {
    yPercent: 100,
    opacity: 0,
    duration: 0.5,
  })

  return (
    <span ref={ref} className="inline-block">
      {children}
    </span>
  )
}

function SessionCard({
  session,
  isNew,
  hasStarted,
}: {
  session: Session
  isNew: boolean
  hasStarted: boolean
}) {
  const ref = useEnterOnMount<HTMLDivElement>(isNew, {
    opacity: 0,
    y: 14,
    scale: 0.97,
    duration: 0.8,
  })
  const isFull = session.left === 0

  return (
    <div
      ref={ref}
      data-replica-card={isNew ? undefined : ""}
      className={cn(
        "h-full cursor-default border border-white/10 p-4 transition-colors duration-fast hover:bg-white/5"
      )}
    >
      <div
        className={cn(
          "flex h-full flex-col gap-4 transition-opacity duration-slow",
          isFull && "opacity-50"
        )}
      >
        <div className="flex justify-between gap-3 text-sm sm:text-base">
          <div className="flex gap-2.5 whitespace-nowrap">
            <span>{session.time} WITA</span>
            <span aria-hidden className="w-px self-stretch bg-white/10" />
            <span className="text-[#828282]">{session.minutes} Minutes</span>
          </div>
          <span className="overflow-hidden text-[#828282]">
            <Pop key={session.left} isLive={hasStarted}>
              {isFull ? "Full" : `${session.left} left`}
            </Pop>
          </span>
        </div>
        <div className="text-sm sm:text-base">
          <p>{session.name}</p>
          <p className="text-[#828282]">{session.level} Level</p>
        </div>
        <p className="mt-auto text-sm whitespace-nowrap sm:text-base">
          {session.instructor}
        </p>
      </div>
    </div>
  )
}

function dayLabel(offset: number): { date: string; note?: string } {
  const day = new Date()
  day.setDate(day.getDate() + offset)
  const date = String(day.getDate()).padStart(2, "0")
  if (offset === 0) return { date, note: "Today" }
  if (offset === 1) return { date, note: "Tomorrow" }
  return { date }
}

function monthLabel(): string {
  return new Date().toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  })
}

export function ScheduleReplica({ className }: { className?: string }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const entranceRef = useRef<gsap.core.Timeline | null>(null)
  const [arrivalStep] = useState(() => handoffStep)
  const mountStep = arrivalStep ?? 0
  const isInView = useInViewOnce(rootRef)
  const step = useBookingScript(isInView, mountStep)
  const days = applyEvents(EVENTS.slice(0, step))
  const mountedIds = idsShownBy(mountStep)

  useEffect(() => {
    const root = rootRef.current
    handoffStep = null
    if (!root || arrivalStep !== null) return
    const pick = (attr: string) => root.querySelectorAll(`[${attr}]`)
    const mm = gsap.matchMedia()
    mm.add(NO_MOTION_PREF, () => {
      entranceRef.current = gsap
        .timeline({ paused: true, defaults: { ease: "expo.out" } })
        .from(pick("data-replica-rule"), {
          scaleX: 0,
          transformOrigin: "left",
          duration: 1.2,
          stagger: 0.08,
        })
        .from(
          pick("data-replica-month"),
          { yPercent: 100, opacity: 0, duration: 0.9 },
          0
        )
        .from(
          pick("data-replica-day"),
          { y: 20, opacity: 0, duration: 0.8, stagger: 0.12 },
          0.15
        )
        .from(
          pick("data-replica-card"),
          { y: 24, opacity: 0, duration: 0.9, stagger: 0.07 },
          0.3
        )
    })
    return () => {
      entranceRef.current = null
      mm.revert()
    }
  }, [arrivalStep])

  useEffect(() => {
    if (isInView) entranceRef.current?.play()
  }, [isInView])

  return (
    <div
      ref={rootRef}
      aria-hidden
      className={cn(hanken.className, "text-white select-none", className)}
    >
      <div className="relative overflow-hidden py-6">
        <h2
          data-replica-month
          suppressHydrationWarning
          className={cn(anton.className, "text-[2rem] leading-8 uppercase")}
        >
          {monthLabel()}
        </h2>
      </div>
      {days.map((sessions, offset) => {
        const label = dayLabel(offset)
        return (
          <div key={offset} className="@container relative">
            <span
              data-replica-rule
              className="absolute inset-x-0 top-0 h-px bg-white/10"
            />
            <div className="flex flex-col gap-4 py-8 sm:flex-row">
              <div
                data-replica-day
                className="flex flex-col gap-2.5 sm:w-24 sm:shrink-0"
              >
                <p
                  suppressHydrationWarning
                  className={cn(anton.className, "text-[2rem] leading-8")}
                >
                  {label.date}
                </p>
                {label.note ? (
                  <p className="text-lg text-[#828282]">{label.note}</p>
                ) : null}
              </div>
              <div className="grid flex-1 gap-4 @2xl:grid-cols-2 @5xl:grid-cols-3">
                {sessions.map((session) => (
                  <SessionCard
                    key={session.id}
                    session={session}
                    isNew={!mountedIds.has(session.id)}
                    hasStarted={step > mountStep}
                  />
                ))}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
