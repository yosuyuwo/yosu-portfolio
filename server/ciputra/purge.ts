import "server-only"

import type { CiputraDb } from "./db"
import { failInternal } from "./procedures"
import { removeAllObjects } from "./storage"

export async function purgeSession(
  db: CiputraDb
): Promise<{ removedFiles: number }> {
  const removedFiles = await removeAllObjects(db)
  const { error } = await db.rpc("ciputra_purge")
  if (error) failInternal("purge session", error)
  return { removedFiles }
}
