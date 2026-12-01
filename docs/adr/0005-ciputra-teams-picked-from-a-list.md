# Ciputra session: students pick their team from a list

Teams first had a 4-character join code: one teammate created the team, then read the code out to the others. With about 16 students in one room, the code added a step and a way to get it wrong without keeping anyone out who mattered. Students now see every team, with its mascot and members, and tap theirs. The session code on the join screen is still what keeps outsiders out.

## Considered options

- **Join codes per team** — stops someone joining the wrong team by accident, but costs time and support during a short class.
- **Presenter assigns students** — no mistakes, but the presenter would be busy at the start, when they are needed most.
- **Pick from a list (chosen)** — one tap, and teammates' names show it is the right team.

## Consequences

- The `code` column is gone from `ciputra_teams`; the projector shows team names and mascots, not codes.
- Students can change team (leave, then pick again) and change their name from the user menu; their team keeps everything they made.
