import type { ReactNode } from "react"

import { WORK_ITEMS } from "@/app/_lib/works"

import { DetailChrome } from "./_components/detail-chrome"

const ISLAND_WORKS = WORK_ITEMS.map((work) => ({ ...work, sections: [] }))

export default function V2WorkLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return <DetailChrome works={ISLAND_WORKS}>{children}</DetailChrome>
}
