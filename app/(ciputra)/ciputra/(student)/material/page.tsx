import type { Metadata } from "next"

import { SlideDeck } from "./_components/slide-deck"

export const metadata: Metadata = { title: "Material" }

export default function MaterialPage() {
  return <SlideDeck />
}
