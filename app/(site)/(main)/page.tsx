import type { Metadata } from "next"

import { WORK_ITEMS } from "@/app/_lib/works"
import { JsonLd } from "@/lib/seo/json-ld"
import { homeSchema } from "@/lib/seo/schemas"
import { SITE_METADATA } from "@/lib/site-content"

import { WipeDeck } from "./_components/wipe-deck"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
  },
}

// the deck shows no case-study sections, so they stay out of the page it sends
const DECK_WORKS = WORK_ITEMS.map((work) => ({ ...work, sections: [] }))

export default function Page() {
  return (
    <>
      <JsonLd data={homeSchema()} />
      <WipeDeck works={DECK_WORKS} />
    </>
  )
}
