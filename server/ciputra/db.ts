import "server-only"

import { createClient, type SupabaseClient } from "@supabase/supabase-js"

import type { CiputraDatabase } from "./database.types"

export type CiputraDb = SupabaseClient<CiputraDatabase>

export const FILES_BUCKET = "ciputra-files"

export function requireEnv(
  name: string,
  value: string | undefined = process.env[name]
): string {
  if (!value) throw new Error(`${name} is not configured`)
  return value
}

let sharedClient: CiputraDb | null = null

export function getCiputraDb(): CiputraDb {
  sharedClient ??= createClient<CiputraDatabase>(
    // NEXT_PUBLIC_ values are only filled in for literal process.env reads
    requireEnv(
      "NEXT_PUBLIC_SUPABASE_URL",
      process.env.NEXT_PUBLIC_SUPABASE_URL
    ),
    requireEnv("SUPABASE_SERVICE_ROLE_KEY"),
    { auth: { persistSession: false, autoRefreshToken: false } }
  )
  return sharedClient
}
