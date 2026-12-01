import { JUDGE_VOTE_WEIGHT } from "@/lib/ciputra/champion"

export type AdminPage = "slides" | "join" | "pitch" | "results" | "submissions"

export const ADMIN_PAGES: Record<
  AdminPage,
  { title: string; description: string }
> = {
  slides: {
    title: "Slides",
    description:
      "Pick what the projector shows. Students can reread every slide this session has reached.",
  },
  join: {
    title: "Join",
    description:
      "Open joining with a session code and watch teams fill up. Pick Join code or Teams, then show it on the projector.",
  },
  pitch: {
    title: "Pitch",
    description:
      "Close submissions, then call each team up. Students rate the team on their phones.",
  },
  results: {
    title: "Results",
    description:
      "Reveal the champion when every team has pitched and the judges have scored.",
  },
  submissions: {
    title: "Submissions",
    description: `Updates live as teams save. Score each team after its pitch: your ratings count as ${JUDGE_VOTE_WEIGHT} classmate votes, and only judges score the prompt.`,
  },
}
