import { ciputraRouter } from "@/server/ciputra/router"

import { createTRPCRouter } from "./init"
import { worksRouter } from "./routers/works"

export const appRouter = createTRPCRouter({
  ciputra: ciputraRouter,
  works: worksRouter,
})

export type AppRouter = typeof appRouter
