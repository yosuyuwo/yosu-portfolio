import "server-only"

import { createTRPCRouter } from "@/server/trpc/init"

import { filesRouter } from "./routers/files"
import { judgingRouter } from "./routers/judging"
import { pitchRouter } from "./routers/pitch"
import { pollRouter } from "./routers/poll"
import { presenterLiveRouter } from "./routers/presenter-live"
import { presenterPrepRouter } from "./routers/presenter-prep"
import { presenterTeamsRouter } from "./routers/presenter-teams"
import { membershipRouter } from "./routers/membership"
import { sessionRouter } from "./routers/session"
import { submissionRouter } from "./routers/submission"

export const ciputraRouter = createTRPCRouter({
  session: sessionRouter,
  membership: membershipRouter,
  poll: pollRouter,
  files: filesRouter,
  submission: submissionRouter,
  pitch: pitchRouter,
  presenter: presenterLiveRouter,
  prep: presenterPrepRouter,
  teams: presenterTeamsRouter,
  judging: judgingRouter,
})
