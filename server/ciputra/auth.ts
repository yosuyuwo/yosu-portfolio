import "server-only"

import { betterAuth } from "better-auth"
import { admin, username } from "better-auth/plugins"
import { adminAc, defaultAc, userAc } from "better-auth/plugins/admin/access"
import { Pool } from "pg"

import { ciputraSiteUrls, type CiputraSite } from "@/lib/ciputra/host"
import { PRESENTER_COOKIE_PREFIX } from "@/lib/ciputra/presenter"

import { requireEnv } from "./db"

const MAX_POOL_CONNECTIONS = 3
const POOL_IDLE_TIMEOUT_MS = 20_000
const POOL_CONNECT_TIMEOUT_MS = 10_000
const SESSION_LIFETIME_SECONDS = 60 * 60 * 24 * 7
const RATE_LIMIT_WINDOW_SECONDS = 300
const MAX_SIGN_IN_ATTEMPTS = 8

const judgeAc = defaultAc.newRole({ user: [], session: [] })

function createAuth(site: CiputraSite) {
  return betterAuth({
    baseURL: requireEnv(
      site === "uc" ? "UC_URL" : "CIPUTRA_URL",
      ciputraSiteUrls()[site]
    ),
    secret: requireEnv("CIPUTRA_AUTH_SECRET"),
    database: new Pool({
      connectionString: requireEnv("CIPUTRA_AUTH_DATABASE_URL"),
      max: MAX_POOL_CONNECTIONS,
      idleTimeoutMillis: POOL_IDLE_TIMEOUT_MS,
      connectionTimeoutMillis: POOL_CONNECT_TIMEOUT_MS,
      // Supabase's pooler certificate isn't in Node's trust store; same posture as the chat database
      ssl: { rejectUnauthorized: false },
    }),
    user: { modelName: "ciputra_auth_user" },
    session: {
      modelName: "ciputra_auth_session",
      expiresIn: SESSION_LIFETIME_SECONDS,
    },
    account: { modelName: "ciputra_auth_account" },
    verification: { modelName: "ciputra_auth_verification" },
    emailAndPassword: { enabled: true, disableSignUp: true },
    // database storage because each serverless instance would otherwise keep its own count
    rateLimit: {
      enabled: true,
      storage: "database",
      modelName: "ciputra_auth_rate_limit",
      customRules: {
        "/sign-in/username": {
          window: RATE_LIMIT_WINDOW_SECONDS,
          max: MAX_SIGN_IN_ATTEMPTS,
        },
        "/sign-in/email": {
          window: RATE_LIMIT_WINDOW_SECONDS,
          max: MAX_SIGN_IN_ATTEMPTS,
        },
      },
    },
    advanced: {
      cookiePrefix: PRESENTER_COOKIE_PREFIX,
      database: { generateId: "uuid" },
    },
    plugins: [
      username(),
      admin({
        defaultRole: "user",
        roles: { admin: adminAc, user: userAc, judge: judgeAc },
      }),
    ],
  })
}

type CiputraAuth = ReturnType<typeof createAuth>

const authBySite = new Map<CiputraSite, CiputraAuth>()

// lazy so the portfolio still builds and runs on deployments without this site's env vars
export function getAuth(site: CiputraSite): CiputraAuth {
  const existing = authBySite.get(site)
  if (existing) return existing
  const auth = createAuth(site)
  authBySite.set(site, auth)
  return auth
}
