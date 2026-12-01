# Ciputra session setup

1. Run `supabase/ciputra-auth.sql`, then `supabase/ciputra.sql`, in the Supabase SQL editor.
2. In a separate query (never commit a real password), give the auth role a login. Letters and digits only:

   ```sql
   alter role ciputra_auth with login password 'PUT-A-LONG-RANDOM-PASSWORD-HERE';
   ```

   `pnpm ciputra:env` generates a password and writes the matching variables to `.env.local`.
3. Set `CIPUTRA_AUTH_DATABASE_URL` from Supabase's Connect panel → "Transaction pooler":

   ```
   postgresql://ciputra_auth.<project-ref>:<password>@<pooler-host>:6543/postgres
   ```

4. Create the presenter login with `pnpm ciputra:create-admin <username> <password> "Name"`. Add `judge` as a fourth argument for the lecturer: judges only see Submissions, where they score each team.

Older databases: run `supabase/ciputra-hackathon-visible.sql`, `supabase/ciputra-drop-team-code.sql`, `supabase/ciputra-slide-steps.sql`, `supabase/ciputra-present-screen.sql`, `supabase/ciputra-sessions.sql`, `supabase/ciputra-quiz.sql` and `supabase/ciputra-timer-style.sql` once.

## Second host (uc)

The same app also answers on `UC_URL` with its own deck and its own data: the `uc` Postgres schema mirrors `public.ciputra_*`, uploads go to the `uc-files` bucket, and the live channel is `uc:session`. Presenter logins are shared between both hosts.

1. Run `supabase/ciputra-uc.sql`.
2. Supabase → Project Settings → Data API → Exposed schemas: add `uc`.
3. Set `UC_URL` (local: `http://uc.localhost:3002`) and add the domain to the Vercel project.

After the event, delete every row with `pnpm ciputra:purge --yes` (ciputra) and `pnpm ciputra:purge --yes uc`.
