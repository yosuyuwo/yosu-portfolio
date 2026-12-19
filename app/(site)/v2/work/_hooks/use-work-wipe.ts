import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

import { scrollInstant } from "@/app/_lib/smooth-scroll"
import type { WorkItem } from "@/app/_lib/work-item"

import { whenCalm } from "../../_lib/when-calm"
import { v2WorkPath } from "../_lib/paths"

type Wipe = { from: string; work: WorkItem; hasPassedIsland: boolean }

// wipes to another work: the route changes under the landed wipe, and the new hero waits until the page can draw its entrance
export function useWorkWipe(currentSlug: string) {
  const router = useRouter()
  const [wipe, setWipe] = useState<Wipe | null>(null)
  const [isArriving, setArriving] = useState(false)

  // during render, so the wipe leaves in the same commit that brings the new page
  if (wipe && wipe.from !== currentSlug) {
    setWipe(null)
    setArriving(wipe.work.slug === currentSlug)
  }

  useEffect(() => {
    if (!isArriving) return
    return whenCalm(() => setArriving(false))
  }, [isArriving])

  function wipeTo(work: WorkItem) {
    if (wipe) return
    router.prefetch(v2WorkPath(work.slug))
    setWipe({ from: currentSlug, work, hasPassedIsland: false })
  }

  function handlePassIsland() {
    setWipe((current) => current && { ...current, hasPassedIsland: true })
  }

  function handleLanded() {
    if (!wipe) return
    scrollInstant(0)
    router.push(v2WorkPath(wipe.work.slug), { scroll: false })
  }

  return { wipe, isArriving, wipeTo, handlePassIsland, handleLanded }
}
