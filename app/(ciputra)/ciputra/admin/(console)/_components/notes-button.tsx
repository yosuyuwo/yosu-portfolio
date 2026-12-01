"use client"

import { NotebookPen } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

import { NotesList } from "./notes-list"

export function NotesButton() {
  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button
            type="button"
            size="lg"
            className="fixed right-5 bottom-5 z-40 gap-2 squircle bg-brand text-background shadow-lg hover:bg-brand/90"
          />
        }
      >
        <NotebookPen /> Notes
      </SheetTrigger>
      <SheetContent className="gap-0 data-[side=right]:w-full data-[side=right]:sm:max-w-md">
        <SheetHeader className="pr-12">
          <SheetTitle className="font-serif text-xl font-normal tracking-[-0.025em]">
            Notes
          </SheetTitle>
          <SheetDescription>
            Jot things down as they come up. Edits save when you click away.
          </SheetDescription>
        </SheetHeader>
        <NotesList />
      </SheetContent>
    </Sheet>
  )
}
