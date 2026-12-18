import wilmotsTall from "../_assets/wilmots-tall.webp"
import wilmotsWide from "../_assets/wilmots-wide.webp"
import morfolabsTall from "../_assets/morfolabs-tall.webp"
import morfolabsWide from "../_assets/morfolabs-wide.webp"
import elevateTall from "../_assets/elevate-tall.webp"
import elevateWide from "../_assets/elevate-wide.webp"
import rallyrTall from "../_assets/rallyr-tall.webp"
import rallyrWide from "../_assets/rallyr-wide.webp"
import terbitTall from "../_assets/terbit-tall.webp"
import terbitWide from "../_assets/terbit-wide.webp"
import gaianaTall from "../_assets/gaiana-tall.webp"
import gaianaWide from "../_assets/gaiana-wide.webp"
import abiTall from "../_assets/abi-tall.webp"
import abiWide from "../_assets/abi-wide.webp"

// a slow connection gets fewer cuts, never a longer wait
const LOAD_CAP_MS = 2500

// dark to light, because alternating them at this speed would strobe
const SHOTS = [
  { wide: wilmotsWide, tall: wilmotsTall },
  { wide: morfolabsWide, tall: morfolabsTall },
  { wide: elevateWide, tall: elevateTall },
  { wide: terbitWide, tall: terbitTall },
  { wide: rallyrWide, tall: rallyrTall },
  { wide: gaianaWide, tall: gaianaTall },
  { wide: abiWide, tall: abiTall },
]

async function loadShot(src: string): Promise<HTMLImageElement> {
  const image = new Image()
  image.src = src
  image.alt = ""
  image.className = "invisible absolute inset-0 size-full object-cover"
  await image.decode()
  return image
}

/** The work heroes that arrived in time, in cutting order. */
export async function loadShots(): Promise<HTMLImageElement[]> {
  const shape = window.innerWidth > window.innerHeight ? "wide" : "tall"
  const ready: (HTMLImageElement | null)[] = SHOTS.map(() => null)
  const loading = SHOTS.map((shot, i) =>
    loadShot(shot[shape].src).then(
      (image) => void (ready[i] = image),
      // a missing still only costs its own cut
      () => undefined
    )
  )
  const cap = new Promise((resolve) => setTimeout(resolve, LOAD_CAP_MS))
  await Promise.race([Promise.all(loading), cap])
  return ready.filter((shot) => shot !== null)
}
