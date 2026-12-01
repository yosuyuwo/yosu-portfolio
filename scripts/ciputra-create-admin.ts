import { isStaffRole } from "@/lib/ciputra/presenter"
import { getAuth } from "@/server/ciputra/auth"

const [rawUsername, password, displayName, rawRole = "admin"] =
  process.argv.slice(2)
const MIN_PASSWORD_LENGTH = 12

if (!rawUsername || !password) {
  throw new Error(
    'Usage: pnpm ciputra:create-admin <username> <password> ["Your name"] [admin|judge]'
  )
}
if (password.length < MIN_PASSWORD_LENGTH) {
  throw new Error(
    `Use a password of at least ${MIN_PASSWORD_LENGTH} characters.`
  )
}

if (!isStaffRole(rawRole)) {
  throw new Error('The role must be "admin" or "judge".')
}

const username = rawUsername.trim().toLowerCase()

// Better Auth needs an email column; this placeholder is never mailed or shown
// both sites share the presenter accounts, so either site's auth can create one
await getAuth("ciputra").api.createUser({
  body: {
    email: `${username}@presenter.invalid`,
    password,
    name: displayName ?? username,
    role: rawRole,
    data: { username, displayUsername: rawUsername.trim() },
  },
})

console.log(`${rawRole} account created: ${username}`)
process.exit(0)
