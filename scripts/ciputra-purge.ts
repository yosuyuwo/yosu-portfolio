import { getCiputraDb } from "@/server/ciputra/db"
import { purgeSession } from "@/server/ciputra/purge"

if (process.argv[2] !== "--yes") {
  throw new Error(
    "This deletes every team, student, vote, note and upload. Run with --yes to confirm."
  )
}

const { removedFiles } = await purgeSession(getCiputraDb())
console.log(`Session data deleted. Removed ${removedFiles} uploaded files.`)
process.exit(0)
