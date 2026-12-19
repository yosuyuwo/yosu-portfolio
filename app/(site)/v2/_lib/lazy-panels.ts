import { lazy } from "react"

const loadHeroBlock = () =>
  import("../../(chrome)/work/[slug]/_components/case-study-hero")
const loadFooterDither = () => import("@/app/_components/footer-dither")

export const LazyHeroBlock = lazy(() =>
  loadHeroBlock().then((module) => ({ default: module.HeroBlock }))
)
export const LazyFooterDither = lazy(() =>
  loadFooterDither().then((module) => ({ default: module.FooterDither }))
)

/** Fetches the code of the panels below ahead of mounting them. */
export function preloadPanels(): void {
  void loadHeroBlock()
  void loadFooterDither()
}
