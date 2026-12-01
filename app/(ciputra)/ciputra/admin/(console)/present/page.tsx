import type { Metadata } from "next"

import { requirePresenter } from "../_lib/require-presenter"
import { siteHost } from "../_lib/site-host"
import { PresentScreen } from "./_components/present-screen"

export const metadata: Metadata = { title: "Present" }

export default async function PresentPage() {
  await requirePresenter()
  return <PresentScreen siteHost={await siteHost()} />
}
