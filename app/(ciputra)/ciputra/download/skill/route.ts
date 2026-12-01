import { LANDING_PAGE_SKILL, SKILL_FILE_NAME } from "@/lib/ciputra/skills"

import { requireHandoutViewer } from "../_lib/require-handout-viewer"

export async function GET() {
  await requireHandoutViewer()
  return new Response(LANDING_PAGE_SKILL, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Disposition": `attachment; filename="${SKILL_FILE_NAME}"`,
    },
  })
}
