import { getCiputraDb } from "@/server/ciputra/db"
import { purgeSession } from "@/server/ciputra/purge"
import { parseSiteArg } from "@/lib/ciputra/host"

if (process.argv[2] !== "--yes") {
  throw new Error(
    "This deletes every team, student, vote, note and upload. Run with --yes [ciputra|uc] to confirm."
  )
}

const site = parseSiteArg(process.argv[3])
const { removedFiles } = await purgeSession(getCiputraDb(site))
console.log(
  `${site} session data deleted. Removed ${removedFiles} uploaded files.`
)
process.exit(0)
