import type { Slide } from "./deck"

export type PresenterNotes = Readonly<Record<string, string>>

export function slideNoteKey(slideId: string): string {
  return `slide:${slideId}`
}

export function speakerNotes(slide: Slide, notes: PresenterNotes): string {
  return notes[slideNoteKey(slide.id)] ?? slide.notes
}
