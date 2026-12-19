// whether something between the target and the stage can still scroll that way, so it goes before the wipe
export function canScrollWithin(
  target: EventTarget | null,
  stage: HTMLElement,
  deltaY: number
): boolean {
  let el = target instanceof Element ? target : null
  while (el && el !== stage) {
    const below = el.scrollHeight - el.clientHeight - el.scrollTop
    const room = deltaY > 0 ? below : el.scrollTop
    if (room > 1 && /auto|scroll/.test(getComputedStyle(el).overflowY)) {
      return true
    }
    el = el.parentElement
  }
  return false
}
