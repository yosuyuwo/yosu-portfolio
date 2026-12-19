import abiEvent from "../_assets/abi-event-detail.webp"
import abiHero from "../_assets/abi-hero.webp"
import elevateClasses from "../_assets/elevate-classes-carousel.webp"
import elevateStudio from "../_assets/elevate-studio.webp"
import gaianaCatalogue from "../_assets/gaiana-catalogue.webp"
import gaianaHome from "../_assets/gaiana-home.webp"
import morfolabsForm from "../_assets/morfolabs-get-started.webp"
import morfolabsHero from "../_assets/morfolabs-hero.webp"
import rallyrCommunities from "../_assets/rallyr-communities.webp"
import rallyrPayout from "../_assets/rallyr-payout.webp"
import terbitArticle from "../_assets/terbit-landing-one-article.webp"
import terbitNight from "../_assets/terbit-landing-hero-dark.webp"
import wilmotsBox from "../_assets/wilmots-what-you-get.webp"
import wilmotsTable from "../_assets/wilmots-gallery.webp"

import { isLightIntro } from "./is-light-intro"
import { pageContent } from "./page-content"

// past this a very slow connection goes on with the shots it has
const LOAD_CAP_MS = 8000

// dark to light, because alternating them at this speed would strobe; `focus` is the part a tall screen keeps
const SHOTS = [
  { image: morfolabsHero, focus: "50%" },
  { image: wilmotsBox, focus: "11%" },
  { image: elevateStudio, focus: "50%" },
  { image: wilmotsTable, focus: "39%" },
  { image: terbitNight, focus: "50%" },
  { image: morfolabsForm, focus: "75%" },
  { image: elevateClasses, focus: "75%" },
  { image: gaianaHome, focus: "50%" },
  { image: abiHero, focus: "50%" },
  { image: gaianaCatalogue, focus: "50%" },
  { image: terbitArticle, focus: "50%" },
  { image: abiEvent, focus: "50%" },
  // the NDA note sits in the right corner and has to stay in view
  { image: rallyrPayout, focus: "100%" },
  { image: rallyrCommunities, focus: "100%" },
]

async function loadShot(src: string, focus: string): Promise<HTMLImageElement> {
  const image = new Image()
  // the page behind the overlay goes first
  image.fetchPriority = "low"
  image.src = src
  image.alt = ""
  image.className = "invisible absolute inset-0 size-full object-cover"
  image.style.objectPosition = `${focus} 50%`
  await image.decode()
  return image
}

/** The work screenshots in cutting order, once they and the page's own content have loaded; `onProgress` gets the share settled so far, always ending on 1. A light intro gets none. */
export async function loadShots(
  onProgress: (share: number) => void
): Promise<HTMLImageElement[]> {
  const wanted = isLightIntro() ? [] : SHOTS
  const ready: (HTMLImageElement | null)[] = wanted.map(() => null)
  const content = pageContent()
  const total = content.length + wanted.length
  let settled = 0
  let isClosed = false

  function settle() {
    if (isClosed) return
    settled += 1
    onProgress(settled / total)
  }

  const loadingShots = wanted.map(async ({ image, focus }, i) => {
    // a shot that fails only costs its own cut
    const shot = await loadShot(image.src, focus).catch(() => null)
    if (!isClosed) ready[i] = shot
  })
  const loading = [...content, ...loadingShots].map((item) => item.then(settle))
  const cap = new Promise((resolve) => setTimeout(resolve, LOAD_CAP_MS))
  await Promise.race([Promise.all(loading), cap])
  isClosed = true
  if (settled < total) onProgress(1)
  return ready.filter((shot) => shot !== null)
}
