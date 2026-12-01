# Ciputra session: Realtime carries signals, not data

Students must see the presenter's slide, polls, timers and teammates' edits within a second or two. We use Supabase Realtime broadcast, but a message only names what changed (`state`, `poll`, `teams`, `files`, …). Clients react by refetching the matching tRPC queries, so every byte of data still passes the server's access checks (see [0002](0002-ciputra-server-only-data-access.md)).

## Considered options

- **Postgres changes over Realtime** — would need RLS policies per student, which we don't have.
- **Broadcasting the changed rows** — faster, but anyone who can join a channel would see the data, and every payload would need its own shape and checks.
- **Signal, then refetch through tRPC (chosen)** — one extra request per change, nothing private on the channel.

## Consequences

- A failed signal only delays an update: live queries also refetch every 15 s (`LIVE_QUERY_OPTIONS`), on window focus and on reconnect.
- When a channel resubscribes, the client refetches everything, because signals sent while offline are lost.
- Team-scoped events go on a per-team channel; session-wide events on one shared channel.
- One exception carries data: a plain slide move sends `slide` with the presenter's position (`slideIndex`, `slideStep`, `maxSlideReached`). Clients apply it at once, then refetch only the deck and state to confirm. The position isn't private, and slide content still arrives only through tRPC, so a slide that hasn't been unlocked yet still waits for that refetch.
- Channels are private (`supabase/ciputra-realtime-private.sql`): browsers may only listen, so a student can't move the class's slides; only the server, with the service role, sends.
- The presenter's own tabs share each move through the browser's `BroadcastChannel` before the server call, so the projector doesn't wait on the round trip.
- Each signal costs a few serial database calls, so the functions run in `sin1` beside the Singapore database (`vercel.json`).
