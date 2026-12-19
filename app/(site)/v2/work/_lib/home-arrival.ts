// stamped as a "Case study" click leaves the deck, so the work page opens on the hero just as it was and then scrolls on; it expires so a later visit doesn't
const ARRIVAL_WINDOW_MS = 4000
let leftHomeAt = -Infinity
let hasCarriedVideo = false

export function beginHomeArrival({
  isVideoCarried,
}: {
  isVideoCarried: boolean
}): void {
  hasCarriedVideo = isVideoCarried
  leftHomeAt = performance.now()
}

export function isHomeArrival(): boolean {
  return performance.now() - leftHomeAt < ARRIVAL_WINDOW_MS
}

// the deck's video is still playing in its corner, waiting for this page's card to take it over
export function isVideoArriving(): boolean {
  return isHomeArrival() && hasCarriedVideo
}
