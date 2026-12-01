-- Better Auth tables for the presenter, plus a restricted role that can only touch them; camelCase columns are what Better Auth expects.

create table public.ciputra_auth_user (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null unique,
  "emailVerified" boolean not null default false,
  image text,
  "createdAt" timestamptz not null default now(),
  "updatedAt" timestamptz not null default now(),
  username text unique,
  "displayUsername" text,
  role text,
  banned boolean default false,
  "banReason" text,
  "banExpires" timestamptz
);

create table public.ciputra_auth_session (
  id uuid primary key default gen_random_uuid(),
  "expiresAt" timestamptz not null,
  token text not null unique,
  "createdAt" timestamptz not null default now(),
  "updatedAt" timestamptz not null default now(),
  "ipAddress" text,
  "userAgent" text,
  "userId" uuid not null references public.ciputra_auth_user (id) on delete cascade,
  "impersonatedBy" text
);
create index ciputra_auth_session_user_idx on public.ciputra_auth_session ("userId");

create table public.ciputra_auth_account (
  id uuid primary key default gen_random_uuid(),
  "accountId" text not null,
  "providerId" text not null,
  "userId" uuid not null references public.ciputra_auth_user (id) on delete cascade,
  "accessToken" text,
  "refreshToken" text,
  "idToken" text,
  "accessTokenExpiresAt" timestamptz,
  "refreshTokenExpiresAt" timestamptz,
  scope text,
  password text,
  "createdAt" timestamptz not null default now(),
  "updatedAt" timestamptz not null default now()
);
create index ciputra_auth_account_user_idx on public.ciputra_auth_account ("userId");

create table public.ciputra_auth_verification (
  id uuid primary key default gen_random_uuid(),
  identifier text not null,
  value text not null,
  "expiresAt" timestamptz not null,
  "createdAt" timestamptz not null default now(),
  "updatedAt" timestamptz not null default now()
);
create index ciputra_auth_verification_identifier_idx on public.ciputra_auth_verification (identifier);

create table public.ciputra_auth_rate_limit (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  count integer not null,
  "lastRequest" bigint not null
);

alter table public.ciputra_auth_user enable row level security;
alter table public.ciputra_auth_session enable row level security;
alter table public.ciputra_auth_account enable row level security;
alter table public.ciputra_auth_verification enable row level security;
alter table public.ciputra_auth_rate_limit enable row level security;

revoke all on public.ciputra_auth_user, public.ciputra_auth_session, public.ciputra_auth_account,
  public.ciputra_auth_verification, public.ciputra_auth_rate_limit
  from anon, authenticated;

do $$
begin
  if not exists (select 1 from pg_roles where rolname = 'ciputra_auth') then
    create role ciputra_auth nologin nosuperuser nocreatedb nocreaterole noinherit nobypassrls connection limit 20;
  end if;
end
$$;

alter role ciputra_auth set statement_timeout = '8s';

grant usage on schema public to ciputra_auth;
grant select, insert, update, delete on public.ciputra_auth_user, public.ciputra_auth_session,
  public.ciputra_auth_account, public.ciputra_auth_verification, public.ciputra_auth_rate_limit
  to ciputra_auth;

create policy ciputra_auth_all on public.ciputra_auth_user for all to ciputra_auth using (true) with check (true);
create policy ciputra_auth_all on public.ciputra_auth_session for all to ciputra_auth using (true) with check (true);
create policy ciputra_auth_all on public.ciputra_auth_account for all to ciputra_auth using (true) with check (true);
create policy ciputra_auth_all on public.ciputra_auth_verification for all to ciputra_auth using (true) with check (true);
create policy ciputra_auth_all on public.ciputra_auth_rate_limit for all to ciputra_auth using (true) with check (true);

-- Next: the password step in docs/guides/ciputra-setup.md
