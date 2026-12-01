import "server-only"

import { filesBucket, type CiputraDb } from "./db"
import { failInternal } from "./procedures"

const SIGNED_URL_SECONDS = 600
const LIST_PAGE_SIZE = 1000

export async function signedDownloadUrls(
  db: CiputraDb,
  paths: readonly string[]
): Promise<Map<string, string>> {
  if (paths.length === 0) return new Map()
  const { data, error } = await db.storage
    .from(filesBucket(db))
    .createSignedUrls([...paths], SIGNED_URL_SECONDS)
  if (error) failInternal("sign download urls", error)
  return new Map(
    (data ?? []).flatMap((entry) =>
      entry.path && entry.signedUrl
        ? [[entry.path, entry.signedUrl] as const]
        : []
    )
  )
}

export async function removeObjects(
  db: CiputraDb,
  paths: readonly string[]
): Promise<void> {
  if (paths.length === 0) return
  const { error } = await db.storage.from(filesBucket(db)).remove([...paths])
  if (error) failInternal("remove storage objects", error)
}

async function listFolder(db: CiputraDb, prefix: string): Promise<string[]> {
  const { data, error } = await db.storage
    .from(filesBucket(db))
    .list(prefix, { limit: LIST_PAGE_SIZE })
  if (error) failInternal("list storage", error)
  const entries = data ?? []
  const nested = await Promise.all(
    entries.map((entry) => {
      const path = prefix ? `${prefix}/${entry.name}` : entry.name
      // folders come back without an id
      return entry.id ? Promise.resolve([path]) : listFolder(db, path)
    })
  )
  return nested.flat()
}

export async function removeAllObjects(db: CiputraDb): Promise<number> {
  const paths = await listFolder(db, "")
  for (let start = 0; start < paths.length; start += LIST_PAGE_SIZE) {
    await removeObjects(db, paths.slice(start, start + LIST_PAGE_SIZE))
  }
  return paths.length
}
