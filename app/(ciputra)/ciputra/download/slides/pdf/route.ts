import { redirect } from "next/navigation"

import { cdnUrl } from "@/lib/cdn"
import { SLIDES_PDF_KEY } from "@/lib/ciputra/handout"

import { requireHandoutViewer } from "../../_lib/require-handout-viewer"

export async function GET() {
  await requireHandoutViewer()
  redirect(cdnUrl(SLIDES_PDF_KEY))
}
