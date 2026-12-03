import type { Metadata } from "next"

import { Brief } from "./_components/brief"

export const metadata: Metadata = { title: "Brief" }

export default function BriefPage() {
  return <Brief />
}
