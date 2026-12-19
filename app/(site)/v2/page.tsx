import type { Metadata } from "next"

import { V2_PATH } from "@/app/_lib/nav"
import { WORK_ITEMS } from "@/app/_lib/works"
import { SITE_METADATA } from "@/lib/site-content"

import { WipeDeck } from "./_components/wipe-deck"

export const metadata: Metadata = {
  alternates: { canonical: V2_PATH },
  openGraph: {
    type: "profile",
    url: V2_PATH,
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
  },
}

// the deck shows no case-study sections, so they stay out of the page it sends
const DECK_WORKS = WORK_ITEMS.map((work) => ({ ...work, sections: [] }))

export default function Page() {
  return <WipeDeck works={DECK_WORKS} />
}
