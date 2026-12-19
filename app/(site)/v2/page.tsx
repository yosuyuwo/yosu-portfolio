import type { Metadata } from "next"

import { WORK_ITEMS } from "@/app/_lib/works"

import { WipeDeck } from "./_components/wipe-deck"

// a draft of the home page, so it stays out of search
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  robots: { index: false, follow: false },
}

// the deck shows no case-study sections, so they stay out of the page it sends
const DECK_WORKS = WORK_ITEMS.map((work) => ({ ...work, sections: [] }))

export default function Page() {
  return <WipeDeck works={DECK_WORKS} />
}
