# Ciputra session setup

The session site answers on `UC_URL` (local: `http://uc.localhost:3002`). Its data lives in the `uc` Postgres schema, uploads go to a private R2 bucket (`R2_UPLOADS_BUCKET`), and the live channel is `uc:session`.

1. In the Supabase SQL editor, run `supabase/ciputra-auth.sql`, then `supabase/ciputra.sql` and the follow-ups below, then `supabase/ciputra-uc.sql`, `supabase/ciputra-realtime-private.sql` and finally `supabase/ciputra-drop-public.sql`. The uc tables are copied from the public ones, so the public ones are dropped last.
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

Follow-ups to `ciputra.sql`, in this order: `supabase/ciputra-hackathon-visible.sql`, `supabase/ciputra-drop-team-code.sql`, `supabase/ciputra-slide-steps.sql`, `supabase/ciputra-present-screen.sql`, `supabase/ciputra-sessions.sql`, `supabase/ciputra-quiz.sql` and `supabase/ciputra-timer-style.sql` once.

## Upload bucket (R2)

1. Cloudflare → R2 → create a private bucket (no public access, no custom domain), e.g. `uc-uploads`.
2. Bucket → Settings → CORS policy:

   ```json
   [{ "AllowedOrigins": ["https://uc.your-domain.com", "http://uc.localhost:3002"], "AllowedMethods": ["PUT", "GET"], "AllowedHeaders": ["Content-Type"], "MaxAgeSeconds": 3600 }]
   ```

3. R2 → Manage API tokens → create a token with Object Read & Write, scoped to that bucket only.
4. Set `R2_ACCOUNT_ID`, `R2_UPLOADS_ACCESS_KEY_ID`, `R2_UPLOADS_SECRET_ACCESS_KEY` and `R2_UPLOADS_BUCKET`. These are separate from any other R2 keys the site uses.

## Host and schema

1. Supabase → Project Settings → Data API → Exposed schemas: add `uc`.
2. Set `UC_URL` and add the domain to the Vercel project.

After the event, delete every row with `pnpm ciputra:purge --yes`.
