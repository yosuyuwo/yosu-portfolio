import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { SlidesDeck } from "../_components/slides-deck"

export const metadata: Metadata = { title: "AI Fluency slides" }

// only `pnpm ciputra:slides-pdf` reads this, against the local dev server
export default function SlidesRenderPage() {
  if (process.env.NODE_ENV !== "development") notFound()
  return <SlidesDeck />
}
