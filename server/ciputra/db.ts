import "server-only"

import { createClient, type SupabaseClient } from "@supabase/supabase-js"

import type { CiputraSite } from "@/lib/ciputra/host"

import type { CiputraDatabase } from "./database.types"

export type CiputraDb = SupabaseClient<CiputraDatabase>

const SITE_SCHEMAS: Record<CiputraSite, string> = {
  ciputra: "public",
  uc: "uc",
}

const FILES_BUCKETS: Record<CiputraSite, string> = {
  ciputra: "ciputra-files",
  uc: "uc-files",
}

export function requireEnv(
  name: string,
  value: string | undefined = process.env[name]
): string {
  if (!value) throw new Error(`${name} is not configured`)
  return value
}

const clients = new Map<CiputraSite, CiputraDb>()
const bucketsByClient = new WeakMap<CiputraDb, string>()

function createSiteClient(site: CiputraSite): CiputraDb {
  const client = createClient<CiputraDatabase>(
    // NEXT_PUBLIC_ values are only filled in for literal process.env reads
    requireEnv(
      "NEXT_PUBLIC_SUPABASE_URL",
      process.env.NEXT_PUBLIC_SUPABASE_URL
    ),
    requireEnv("SUPABASE_SERVICE_ROLE_KEY"),
    {
      auth: { persistSession: false, autoRefreshToken: false },
      // the uc schema mirrors public's ciputra_* tables, see supabase/ciputra-uc.sql
      db: { schema: SITE_SCHEMAS[site] as "public" },
    }
  )
  bucketsByClient.set(client, FILES_BUCKETS[site])
  return client
}

export function getCiputraDb(site: CiputraSite): CiputraDb {
  const existing = clients.get(site)
  if (existing) return existing
  const client = createSiteClient(site)
  clients.set(site, client)
  return client
}

export function filesBucket(db: CiputraDb): string {
  const bucket = bucketsByClient.get(db)
  if (!bucket) throw new Error("This database client has no files bucket")
  return bucket
}
