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

After the event, delete every row with `pnpm ciputra:purge`.
