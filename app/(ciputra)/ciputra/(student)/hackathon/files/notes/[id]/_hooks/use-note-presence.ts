"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import type { RealtimeChannel } from "@supabase/supabase-js"

import { noteChannel } from "@/lib/ciputra/session"

import { getBrowserSupabase } from "../../../../../../_lib/browser-supabase"

const TYPING_IDLE_MS = 2500

export type NoteVisitor = {
  studentId: string
  name: string
  color: string
  isTyping: boolean
}

type Self = Omit<NoteVisitor, "isTyping">

function readVisitors(channel: RealtimeChannel, selfId: string): NoteVisitor[] {
  const state = channel.presenceState<NoteVisitor>()
  return Object.values(state)
    .flatMap((entries) => entries.slice(0, 1))
    .filter((visitor) => visitor.studentId !== selfId)
}

export function useNotePresence(noteId: string, self: Self | null) {
  const [visitors, setVisitors] = useState<NoteVisitor[]>([])
  const channelRef = useRef<RealtimeChannel | null>(null)
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const isTypingRef = useRef(false)
  const selfId = self?.studentId
  const selfName = self?.name
  const selfColor = self?.color

  useEffect(() => {
    const supabase = getBrowserSupabase()
    if (!supabase || !selfId || !selfName || !selfColor) return

    const presence = { studentId: selfId, name: selfName, color: selfColor }
    const channel = supabase.channel(noteChannel(noteId), {
      config: { private: true, presence: { key: selfId } },
    })
    channelRef.current = channel
    channel
      .on("presence", { event: "sync" }, () =>
        setVisitors(readVisitors(channel, selfId))
      )
      .subscribe((status) => {
        if (status === "SUBSCRIBED")
          void channel.track({ ...presence, isTyping: false })
      })

    return () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current)
      channelRef.current = null
      void supabase.removeChannel(channel)
    }
  }, [noteId, selfId, selfName, selfColor])

  const markTyping = useCallback(() => {
    const channel = channelRef.current
    if (!channel || !selfId || !selfName || !selfColor) return
    const presence = { studentId: selfId, name: selfName, color: selfColor }
    if (!isTypingRef.current) {
      isTypingRef.current = true
      void channel.track({ ...presence, isTyping: true })
    }
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current)
    idleTimerRef.current = setTimeout(() => {
      isTypingRef.current = false
      void channel.track({ ...presence, isTyping: false })
    }, TYPING_IDLE_MS)
  }, [selfId, selfName, selfColor])

  return { visitors, markTyping }
}
