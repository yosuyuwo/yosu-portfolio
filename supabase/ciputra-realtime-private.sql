-- Ciputra Realtime runs on private channels: browsers may only listen to the
-- session and team signals; only the server (service role, which bypasses RLS)
-- sends them. Students may still share presence on note channels.
-- A public channel with the same name is a separate topic, so "Allow public
-- access" can stay on. See docs/adr/0003-ciputra-realtime-signals-only.md.

create policy "ciputra clients receive signals"
on realtime.messages
for select
to anon, authenticated
using (
  realtime.messages.extension = 'broadcast'
  and (
    (select realtime.topic()) in ('ciputra:session', 'uc:session')
    or (select realtime.topic()) like 'ciputra:team:%'
  )
);

create policy "ciputra students see note presence"
on realtime.messages
for select
to anon, authenticated
using (
  realtime.messages.extension in ('broadcast', 'presence')
  and (select realtime.topic()) like 'ciputra:note:%'
);

create policy "ciputra students share note presence"
on realtime.messages
for insert
to anon, authenticated
with check (
  realtime.messages.extension = 'presence'
  and (select realtime.topic()) like 'ciputra:note:%'
);
