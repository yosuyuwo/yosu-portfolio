import { redirect } from "next/navigation"

import { cdnUrl } from "@/lib/cdn"
import { slidesPdfKey } from "@/lib/ciputra/handout"
import { requireRequestSite } from "@/server/ciputra/site"

import { requireHandoutViewer } from "../../_lib/require-handout-viewer"

export async function GET() {
  await requireHandoutViewer()
  redirect(cdnUrl(slidesPdfKey(await requireRequestSite())))
}
