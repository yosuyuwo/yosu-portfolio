import "server-only"

import {
  LIVE_CHANNEL,
  teamChannel,
  type LiveEvent,
  type TeamEvent,
} from "@/lib/ciputra/session"

import { getCiputraDb } from "./db"

// see docs/adr/0003-ciputra-realtime-signals-only.md
async function send(channelName: string, event: string): Promise<void> {
  try {
    const channel = getCiputraDb().channel(channelName)
    await channel.httpSend(event, { at: Date.now() })
  } catch (error) {
    console.error("[ciputra] realtime signal failed", channelName, event, error)
  }
}

export function notifyLive(event: LiveEvent): Promise<void> {
  return send(LIVE_CHANNEL, event)
}

export function notifyTeam(teamId: string, event: TeamEvent): Promise<void> {
  return send(teamChannel(teamId), event)
}
