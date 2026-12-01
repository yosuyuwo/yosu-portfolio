import "server-only"

import type { SlideProgress } from "@/lib/ciputra/deck"
import {
  liveChannel,
  teamChannel,
  type LiveEvent,
  type TeamEvent,
} from "@/lib/ciputra/session"

import { getCiputraDb } from "./db"

// see docs/adr/0003-ciputra-realtime-signals-only.md
async function send(
  channelName: string,
  event: string,
  payload: object = {}
): Promise<void> {
  try {
    const channel = getCiputraDb().channel(channelName, {
      config: { private: true },
    })
    await channel.httpSend(event, { ...payload, at: Date.now() })
  } catch (error) {
    console.error("[ciputra] realtime signal failed", event, error)
  }
}

export function notifyLive(event: LiveEvent): Promise<void> {
  return send(liveChannel(), event)
}

export function notifySlide(progress: SlideProgress): Promise<void> {
  return send(liveChannel(), "slide", progress)
}

export function notifyTeam(teamId: string, event: TeamEvent): Promise<void> {
  return send(teamChannel(teamId), event)
}
