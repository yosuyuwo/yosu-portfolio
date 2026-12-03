import type { Metadata } from "next"

import { PrintToolbar } from "../_components/print-toolbar"
import { requireHandoutViewer } from "../_lib/require-handout-viewer"
import { CheatsheetSheet } from "./_components/cheatsheet-sheet"

export const metadata: Metadata = { title: "Cheatsheet" }

const A4_PAGE = "@page{size:A4;margin:14mm}"

export default async function CheatsheetDownloadPage() {
  await requireHandoutViewer()

  return (
    <>
      <style>{A4_PAGE}</style>
      <PrintToolbar title="Cheatsheet" />
      <CheatsheetSheet />
    </>
  )
}
