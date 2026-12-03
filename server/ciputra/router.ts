import "server-only"

import { createTRPCRouter } from "@/server/trpc/init"

import { filesRouter } from "./routers/files"
import { membershipRouter } from "./routers/membership"
import { pollRouter } from "./routers/poll"
import { presenterLiveRouter } from "./routers/presenter-live"
import { presenterPrepRouter } from "./routers/presenter-prep"
import { presenterTeamsRouter } from "./routers/presenter-teams"
import { sessionRouter } from "./routers/session"
import { studentPageRouter } from "./routers/student-page"

export const ciputraRouter = createTRPCRouter({
  session: sessionRouter,
  membership: membershipRouter,
  poll: pollRouter,
  files: filesRouter,
  studentPage: studentPageRouter,
  presenter: presenterLiveRouter,
  prep: presenterPrepRouter,
  teams: presenterTeamsRouter,
})
