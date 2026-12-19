export const PARKED_TRANSFORM = "translateY(-110%)"

const INTRO = 0
const FIRST_WORK = 1
const GLIMPSE_FADE_SPEED = 3

function part(panel: HTMLElement, name: "face" | "seam"): HTMLElement | null {
  return panel.querySelector<HTMLElement>(`[data-wipe-${name}]`)
}

function setWipe(panel: HTMLElement, liftPx: number): void {
  const face = part(panel, "face")
  const seam = part(panel, "seam")
  if (face) face.style.clipPath = liftPx ? `inset(0 0 ${liftPx}px 0)` : ""
  if (seam) seam.style.transform = liftPx ? `translateY(${-liftPx}px)` : ""
}

// the top panel's bottom row rides up as the wipe's edge, uncovering the panel under it
// `heights` is measured when the panels resize: a read here, after other writes this frame, would lay the page out again
export function placePanels(
  panels: readonly HTMLElement[],
  heights: readonly number[],
  top: number,
  under: number,
  progress: number
): void {
  const isIntroOnTop = top === INTRO
  const introHeight = heights[INTRO] ?? 0
  const topHeight = heights[top] ?? 0
  // the first work waits right below the intro and rises with its edge
  const drop = introHeight * (1 - progress)
  // on a jump past the first work, its glimpse fades to the panel jumped to
  const glimpse =
    under === FIRST_WORK ? 1 : Math.max(0, 1 - progress * GLIMPSE_FADE_SPEED)

  panels.forEach((panel, i) => {
    const isTop = i === top
    const isGlimpse = isIntroOnTop && i === FIRST_WORK && glimpse > 0
    const isShown = isTop || isGlimpse || (i === under && progress > 0)
    panel.style.visibility = isShown ? "visible" : "hidden"
    // parked off screen, not only hidden, so each hero's own observer pauses it
    panel.style.transform = isShown ? "none" : PARKED_TRANSFORM
    if (isGlimpse) panel.style.transform = `translateY(${drop}px)`
    panel.style.opacity = isGlimpse ? String(glimpse) : ""
    panel.style.zIndex = isTop ? "3" : isGlimpse ? "2" : "1"
    setWipe(panel, isTop ? progress * topHeight : 0)
  })
}
