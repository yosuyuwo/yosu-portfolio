import { createClient, type SupabaseClient } from "@supabase/supabase-js"

let browserClient: SupabaseClient | null = null

// see docs/adr/0002-ciputra-server-only-data-access.md
export function getBrowserSupabase(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) return null
  browserClient ??= createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  })
  return browserClient
}
