# Ciputra session: data only through the server

The Ciputra session site (live slides plus a mini hackathon for one guest class) stores teams, students, polls, files, submissions and votes in Supabase. Students sign in with a device cookie, not a Supabase account, so row-level security has no user to check. We keep every read and write on the server: tRPC procedures use the service role, and the browser never queries a table. Each procedure checks who is calling: a visitor (cookie, no team yet), a student (cookie plus team) or the presenter (Better Auth session).

## Considered options

- **Supabase Auth plus RLS per student** — the usual pattern, but needs a sign-up step that a 90-minute class can't spare, and RLS policies would repeat the tRPC rules.
- **Anon key with permissive policies** — rejected: any student could read or change another team's work from the browser console.
- **Service role behind tRPC (chosen)** — one place for access rules; the anon key in the browser only opens Realtime channels and uploads to signed URLs.

## Consequences

- Tables enable RLS with no policies, so the anon and authenticated roles see nothing.
- The storage bucket is private; files are reached only through short-lived signed URLs the server hands out.
- `proxy.ts` only checks that a session cookie exists for routing. Pages and procedures validate the session themselves.
- A database trigger still refuses a vote for your own team, as a second line behind the tRPC check.
- All rows are deleted after the event (`ciputra_purge`, `pnpm ciputra:purge`).
