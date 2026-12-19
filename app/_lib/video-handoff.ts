type VideoHandoff = {
  src: string
  video: HTMLVideoElement
  overlay: HTMLElement
  timeoutId: number
}

const RELEASE_TIMEOUT_MS = 3000

let pending: VideoHandoff | null = null

// above the incoming page's own floating card, under the navigation
const OVER_CARD_Z = "41"

// re-parents the playing video so it outlives the outgoing route until the incoming one paints the same frame
export function liftVideo(container: HTMLElement, clip?: HTMLElement): void {
  releaseVideo()
  const video = container.querySelector("video")
  const holder = video?.parentElement
  // the element whose shape crops the video, when that isn't its parent
  const frame = clip ?? holder
  const src = video?.getAttribute("src")
  if (!video || !holder || !frame || !src || video.paused) return

  const rect = frame.getBoundingClientRect()
  const overlay = document.createElement("div")
  overlay.className = frame.className
  Object.assign(overlay.style, {
    position: "fixed",
    top: `${rect.top}px`,
    left: `${rect.left}px`,
    width: `${rect.width}px`,
    height: `${rect.height}px`,
    margin: "0",
    pointerEvents: "none",
  })
  overlay.setAttribute("aria-hidden", "true")
  if (clip) {
    overlay.style.zIndex = OVER_CARD_Z
    video.style.transform = getComputedStyle(holder).transform
  }
  overlay.append(video)
  document.body.append(overlay)

  pending = {
    src,
    video,
    overlay,
    timeoutId: window.setTimeout(releaseVideo, RELEASE_TIMEOUT_MS),
  }
}

export function claimVideo(src: string): HTMLVideoElement | null {
  return pending?.src === src ? pending.video : null
}

export function releaseVideo(): void {
  if (!pending) return
  window.clearTimeout(pending.timeoutId)
  pending.video.pause()
  pending.overlay.remove()
  pending = null
}
