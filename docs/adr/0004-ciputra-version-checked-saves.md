# Ciputra session: shared team work never silently overwrites a teammate

Team notes and the hackathon submission are edited by several teammates at once on their phones. Without care, a refetch or the last save wins and wipes what someone was typing.

- **Notes** carry a `version`. A save sends the version the editor opened with and only lands if nobody saved since; otherwise the server refuses it and a conflict dialog lets the student keep their text or take the teammate's.
- **The submission** form pins the copy it opened with. When a teammate saves, the form keeps what you're typing and shows "‹name› saved a newer version" with a button to load it. The save itself is last-write-wins.

## Considered options

- **Last write wins everywhere** — simplest, but loses work in exactly the moment the hackathon is busiest.
- **Real-time collaborative editing (CRDT)** — no conflicts, but far more than a one-off class site needs.
- **Version check on notes, pinned form on the submission (chosen)** — notes are long free text where a lost edit hurts; the submission is one short form a team usually fills together.

## Consequences

- A teammate's note save that arrives by refetch is adopted straight away unless there are unsaved edits.
- Two teammates saving the submission at the same moment still means the later save wins.
