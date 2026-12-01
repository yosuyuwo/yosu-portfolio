import "server-only"

import type { SlideProgress } from "@/lib/ciputra/deck"
import type { CiputraSite } from "@/lib/ciputra/host"
import {
  liveChannel,
  teamChannel,
  type LiveEvent,
  type TeamEvent,
} from "@/lib/ciputra/session"

import { getCiputraDb } from "./db"
import { getRequestSite } from "./site"

// see docs/adr/0003-ciputra-realtime-signals-only.md
async function send(
  channelName: (site: CiputraSite) => string,
  event: string,
  payload: object = {}
): Promise<void> {
  try {
    const site = await getRequestSite()
    if (!site) return
    const channel = getCiputraDb(site).channel(channelName(site), {
      config: { private: true },
    })
    await channel.httpSend(event, { ...payload, at: Date.now() })
  } catch (error) {
    console.error("[ciputra] realtime signal failed", event, error)
  }
}

export function notifyLive(event: LiveEvent): Promise<void> {
  return send(liveChannel, event)
}

export function notifySlide(progress: SlideProgress): Promise<void> {
  return send(liveChannel, "slide", progress)
}

export function notifyTeam(teamId: string, event: TeamEvent): Promise<void> {
  return send(() => teamChannel(teamId), event)
}
