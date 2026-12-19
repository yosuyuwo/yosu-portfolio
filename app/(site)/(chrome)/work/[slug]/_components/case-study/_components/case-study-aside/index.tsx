"use client"

// aside = back link, section list on a rail that bends right around nested items, next project.

import { useEffect, useLayoutEffect, useRef, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import gsap from "gsap"
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"

import { TransitionLink } from "@/app/_components/transition-link"
import { WORK_HOME_PATH } from "@/app/_lib/nav"
import type { WorkItem } from "@/app/_lib/work-item"
import { cn } from "@/lib/utils"

import type { NavItem } from "../../../../_types/case-study"
import { flipTitleTo } from "./_lib/title-flip"

const ACTIVE_LINE = 0.35
const INDENT_PX = 16
const BEND_PX = 14
const RAIL_X = 0.75

type ActivePath = { top: string; sub: string | null }
type FlatItem = NavItem & { depth: number }
type Span = { id: string; from: number; to: number }

function flatten(items: readonly NavItem[]): FlatItem[] {
  return items.flatMap((item) => [
    { ...item, depth: 0 },
    ...(item.children ?? []).map((child) => ({ ...child, depth: 1 })),
  ])
}

function passedLine(id: string): boolean {
  const el = document.getElementById(id)
  return (
    !!el && el.getBoundingClientRect().top <= window.innerHeight * ACTIVE_LINE
  )
}

function useActivePath(items: readonly NavItem[]): ActivePath {
  const [key, setKey] = useState(`${items[0].id}/`)

  useEffect(() => {
    let frame = 0
    function measure() {
      frame = 0
      const top = items.filter((item) => passedLine(item.id)).at(-1) ?? items[0]
      const sub = top.children?.filter((c) => passedLine(c.id)).at(-1)
      setKey(`${top.id}/${sub?.id ?? ""}`)
    }
    function handleScroll() {
      if (!frame) frame = requestAnimationFrame(measure)
    }
    measure()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", handleScroll)
    }
  }, [items])

  const [top, sub] = key.split("/")
  return { top, sub: sub || null }
}

// one point per item edge; a depth change bends the rail across the boundary between two items
function railPath(list: HTMLElement, flat: FlatItem[]) {
  const listTop = list.getBoundingClientRect().top
  const rows = flat.map((item) => {
    const el = list.querySelector<HTMLElement>(`[data-nav-id="${item.id}"]`)
    const rect = el?.getBoundingClientRect()
    return {
      id: item.id,
      x: RAIL_X + item.depth * INDENT_PX,
      top: (rect?.top ?? 0) - listTop,
      bottom: (rect?.bottom ?? 0) - listTop,
    }
  })

  const prefixes: string[] = []
  let d = ""
  rows.forEach((row, i) => {
    const prev = rows[i - 1]
    const next = rows[i + 1]
    const start = prev && prev.x !== row.x ? row.top + BEND_PX / 2 : row.top
    const end = next && next.x !== row.x ? row.bottom - BEND_PX / 2 : row.bottom
    if (!prev) d = `M ${row.x} ${start}`
    else if (prev.x === row.x) d += ` L ${row.x} ${start}`
    else {
      const mid = (prev.bottom + row.top) / 2
      d += ` C ${prev.x} ${mid} ${row.x} ${mid} ${row.x} ${start}`
    }
    prefixes.push(d)
    d += ` L ${row.x} ${end}`
    prefixes.push(d)
  })

  return { d, prefixes, ids: rows.map((r) => r.id) }
}

function useRail(
  listRef: React.RefObject<HTMLElement | null>,
  items: readonly NavItem[]
) {
  const measureRef = useRef<SVGPathElement>(null)
  const [rail, setRail] = useState<{ d: string; spans: Span[] }>({
    d: "",
    spans: [],
  })

  useLayoutEffect(() => {
    const list = listRef.current
    const probe = measureRef.current
    if (!list || !probe) return
    const flat = flatten(items)
    function build() {
      if (!list || !probe) return
      const { d, prefixes, ids } = railPath(list, flat)
      const lengths = prefixes.map((p) => {
        probe.setAttribute("d", p)
        return probe.getTotalLength()
      })
      setRail({
        d,
        spans: ids.map((id, i) => ({
          id,
          from: lengths[i * 2],
          to: lengths[i * 2 + 1],
        })),
      })
    }
    build()
    const observer = new ResizeObserver(build)
    observer.observe(list)
    return () => observer.disconnect()
  }, [listRef, items])

  return { measureRef, ...rail }
}

function useRailMarker(
  markRef: React.RefObject<SVGPathElement | null>,
  span: Span | undefined
) {
  const stateRef = useRef({ from: 0, to: 0 })

  useEffect(() => {
    const mark = markRef.current
    if (!mark || !span) return
    const state = stateRef.current
    const apply = () => {
      mark.style.strokeDasharray = `${state.to - state.from} 100000`
      mark.style.strokeDashoffset = `${-state.from}`
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const tween = gsap.to(state, {
      from: span.from,
      to: span.to,
      duration: reduce ? 0 : 0.6,
      ease: "expo.out",
      onUpdate: apply,
      onComplete: apply,
    })
    return () => {
      tween.kill()
    }
  }, [markRef, span])
}

function jumpTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
}

function NavButton({ item, isActive }: { item: FlatItem; isActive: boolean }) {
  const isNested = item.depth > 0
  return (
    <button
      type="button"
      data-nav-id={item.id}
      onClick={() => jumpTo(item.id)}
      aria-current={isActive ? "location" : undefined}
      className={cn(
        "w-full text-left transition-colors duration-fast hover:text-foreground",
        isNested ? "py-1 pl-9 text-[13px] leading-snug" : "py-1.5 pl-5 text-sm",
        isActive ? "text-foreground" : "text-muted-foreground"
      )}
    >
      {item.label}
    </button>
  )
}

function NextProjectLink({ next, href }: { next: WorkItem; href: string }) {
  const router = useRouter()
  const titleRef = useRef<HTMLSpanElement>(null)
  const isBusyRef = useRef(false)

  return (
    <Link
      href={href}
      onNavigate={(event) => {
        const title = titleRef.current
        const reduce = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
        if (!title || reduce) return
        event.preventDefault()
        if (isBusyRef.current) return
        isBusyRef.current = true
        flipTitleTo(title, () => router.push(href, { scroll: false }))
      }}
      className="group flex flex-col gap-1.5 border-t border-border pt-6"
    >
      <span className="text-sm text-muted-foreground">Next project</span>
      <span className="flex items-center gap-2 font-serif text-2xl leading-tight tracking-[-0.02em] transition-colors duration-fast group-hover:text-brand group-focus-visible:text-brand">
        <span ref={titleRef}>{next.title}</span>
        <ArrowRightIcon
          aria-hidden
          className="size-4 transition-transform duration-normal ease-out-expo group-hover:translate-x-1"
        />
      </span>
    </Link>
  )
}

export function CaseStudyAside({
  items,
  next,
  nextHref = `/work/${next.slug}`,
  isUnderIsland = false,
}: {
  items: readonly NavItem[]
  next: WorkItem
  nextHref?: string
  isUnderIsland?: boolean
}) {
  const { top, sub } = useActivePath(items)
  const listRef = useRef<HTMLOListElement>(null)
  const markRef = useRef<SVGPathElement>(null)
  const { measureRef, d, spans } = useRail(listRef, items)
  useRailMarker(
    markRef,
    spans.find((s) => s.id === (sub ?? top))
  )
  const flat = flatten(items)

  return (
    <nav
      aria-label="On this page"
      className={cn(
        "sticky flex flex-col gap-12",
        isUnderIsland ? "top-28" : "top-16"
      )}
    >
      {isUnderIsland ? null : (
        <TransitionLink
          href={WORK_HOME_PATH}
          className="group inline-flex w-fit items-center gap-1.5 text-sm text-muted-foreground transition-colors duration-fast hover:text-foreground"
        >
          <ArrowLeftIcon
            aria-hidden
            className="size-3.5 transition-transform duration-normal ease-out-expo group-hover:-translate-x-0.5"
          />
          Back to home
        </TransitionLink>
      )}

      <div className="relative">
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-0 size-full overflow-visible"
        >
          <path ref={measureRef} fill="none" stroke="none" />
          <path
            d={d}
            fill="none"
            stroke="currentColor"
            strokeWidth={1}
            className="text-border"
          />
          <path
            ref={markRef}
            d={d}
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            className="text-brand"
            style={{ strokeDasharray: "0 100000" }}
          />
        </svg>
        <ol ref={listRef} className="relative flex flex-col">
          {flat.map((item) => (
            <li key={item.id}>
              <NavButton
                item={item}
                isActive={item.depth === 0 ? item.id === top : item.id === sub}
              />
            </li>
          ))}
        </ol>
      </div>

      <NextProjectLink next={next} href={nextHref} />
    </nav>
  )
}
