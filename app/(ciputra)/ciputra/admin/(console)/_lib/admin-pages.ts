export type AdminPage = "slides" | "join" | "submissions"

export const ADMIN_PAGES: Record<
  AdminPage,
  { title: string; description: string }
> = {
  slides: {
    title: "Slides",
    description: "Pick what the projector shows.",
  },
  join: {
    title: "Join",
    description:
      "Open joining with a session code and watch teams fill up. Pick Join code or Teams, then show it on the projector.",
  },
  submissions: {
    title: "Submissions",
    description:
      "Each student's company profile and their feedback on the class.",
  },
}
