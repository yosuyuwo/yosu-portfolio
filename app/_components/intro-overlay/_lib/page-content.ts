function isOnScreen(image: HTMLImageElement): boolean {
  const { top, bottom, left, right, width } = image.getBoundingClientRect()
  return (
    width > 0 &&
    bottom > 0 &&
    right > 0 &&
    top < window.innerHeight &&
    left < window.innerWidth
  )
}

function settled(image: HTMLImageElement): Promise<void> {
  if (image.complete) return Promise.resolve()
  return new Promise((resolve) => {
    image.addEventListener("load", () => resolve(), { once: true })
    image.addEventListener("error", () => resolve(), { once: true })
  })
}

/** What the page shows first once the overlay lifts: its fonts and every image on screen. */
export function pageContent(): Promise<unknown>[] {
  const images = [...document.querySelectorAll<HTMLImageElement>("main img")]
  return [document.fonts.ready, ...images.filter(isOnScreen).map(settled)]
}
