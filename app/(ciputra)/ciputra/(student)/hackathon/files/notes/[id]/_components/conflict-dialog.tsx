"use client"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

type Props = {
  isOpen: boolean
  editorName: string
  theirBody: string
  onUseTheirs: () => void
  onKeepMine: () => void
}

export function ConflictDialog({
  isOpen,
  editorName,
  theirBody,
  onUseTheirs,
  onKeepMine,
}: Props) {
  return (
    <AlertDialog open={isOpen}>
      <AlertDialogContent className="sm:max-w-lg">
        <AlertDialogHeader>
          <AlertDialogTitle>{editorName} changed this note</AlertDialogTitle>
          <AlertDialogDescription>
            They saved while you were typing. Pick which version to keep. Copy
            anything you need from theirs first.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <pre className="max-h-56 overflow-auto rounded-lg bg-muted p-3 font-sans text-sm whitespace-pre-wrap">
          {theirBody || "(empty)"}
        </pre>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={onUseTheirs}>
            Use their version
          </AlertDialogCancel>
          <AlertDialogAction onClick={onKeepMine}>Keep mine</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
