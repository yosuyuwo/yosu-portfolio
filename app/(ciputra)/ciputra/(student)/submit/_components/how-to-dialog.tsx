"use client"

import { CircleHelp } from "lucide-react"
import Image, { type StaticImageData } from "next/image"
import type { ReactNode } from "react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import geminiCode from "./how-to/gemini-code.webp"
import geminiCopy from "./how-to/gemini-copy.webp"
import geminiSelect from "./how-to/gemini-select.webp"
import sitesCancel from "./how-to/sites-cancel.webp"
import sitesCopy from "./how-to/sites-copy.webp"
import sitesEdit from "./how-to/sites-edit.webp"
import sitesSelect from "./how-to/sites-select.webp"
import submitNames from "./how-to/submit-names.webp"
import submitPaste from "./how-to/submit-paste.webp"
import submitPreview from "./how-to/submit-preview.webp"
import submitSave from "./how-to/submit-save.webp"

type Step = { image: StaticImageData; alt: string; text: ReactNode }

function Key({ children }: { children: ReactNode }) {
  return (
    <kbd className="rounded border bg-muted px-1 py-px font-mono text-[0.8em] text-foreground">
      {children}
    </kbd>
  )
}

function Shortcut({ letter }: { letter: string }) {
  return (
    <>
      <Key>Ctrl</Key>+<Key>{letter}</Key> (<Key>⌘</Key>+<Key>{letter}</Key> on
      Mac)
    </>
  )
}

const FROM_CANVAS: readonly Step[] = [
  {
    image: geminiCode,
    alt: "Gemini Canvas with the Code tab picked, showing the page's code",
    text: (
      <>
        On a laptop, open your Gemini chat. At the top of the Canvas panel,
        switch from <strong>Preview</strong> to <strong>Code</strong>.
      </>
    ),
  },
  {
    image: geminiSelect,
    alt: "All of the code highlighted after pressing Ctrl and A",
    text: (
      <>
        Click inside the code and press <Shortcut letter="A" /> to select all of
        it.
      </>
    ),
  },
  {
    image: geminiCopy,
    alt: "Ctrl and C pressed, with a Copied check",
    text: (
      <>
        Press <Shortcut letter="C" /> to copy it. Copy the code, not the share
        link: that link only opens your page inside Gemini.
      </>
    ),
  },
]

const FROM_SITES: readonly Step[] = [
  {
    image: sitesSelect,
    alt: "Google Sites editor with the page's box selected and its toolbar showing",
    text: (
      <>
        Open your site in the Google Sites editor, not the published link, and
        click the box that holds your page.
      </>
    ),
  },
  {
    image: sitesEdit,
    alt: "The Embed from the web window open on the Embed code tab",
    text: (
      <>
        Click the pencil in its small toolbar. The <strong>Embed code</strong>{" "}
        window opens with your code.
      </>
    ),
  },
  {
    image: sitesCopy,
    alt: "The code in the Embed code window highlighted and copied",
    text: (
      <>
        Click inside the code, press <Shortcut letter="A" />, then{" "}
        <Key>Ctrl</Key>+<Key>C</Key> to copy it. If the window shows a web
        address under <strong>By URL</strong> instead, copy the code from Gemini
        Canvas.
      </>
    ),
  },
  {
    image: sitesCancel,
    alt: "The pointer on the Cancel button of the Embed code window",
    text: (
      <>
        Press <strong>Cancel</strong> so your site stays as it is.
      </>
    ),
  },
]

const ON_SUBMIT: readonly Step[] = [
  {
    image: submitNames,
    alt: "The Submit page with the company name and your name filled in",
    text: (
      <>
        Fill in your company name and your name. They make your page&apos;s
        link.
      </>
    ),
  },
  {
    image: submitPaste,
    alt: "Ctrl and V pressed in the HTML box",
    text: (
      <>
        Click the HTML box and press <Shortcut letter="V" /> to paste.
      </>
    ),
  },
  {
    image: submitPreview,
    alt: "The page preview open under the HTML box",
    text: (
      <>
        Press <strong>Preview</strong> to check it looks right.
      </>
    ),
  },
  {
    image: submitSave,
    alt: "The Saved message after pressing Save",
    text: (
      <>
        Press <strong>Save</strong>. You can save again any time.
      </>
    ),
  },
]

function StepGroup({
  title,
  steps,
  start = 1,
}: {
  title: string
  steps: readonly Step[]
  start?: number
}) {
  return (
    <section className="flex flex-col gap-4">
      <h3 className="font-serif text-lg font-normal tracking-[-0.025em]">
        {title}
      </h3>
      <ol
        start={start}
        className="flex list-decimal flex-col gap-6 pl-5 marker:text-muted-foreground"
      >
        {steps.map((step) => (
          <li key={step.image.src} className="pl-1">
            <p className="text-pretty">{step.text}</p>
            <Image
              src={step.image}
              alt={step.alt}
              placeholder="blur"
              sizes="(min-width: 640px) 38rem, 100vw"
              className="mt-2.5 h-auto w-full squircle border"
            />
          </li>
        ))}
      </ol>
    </section>
  )
}

function SourceSteps({ steps }: { steps: readonly Step[] }) {
  return (
    <div className="flex flex-col gap-8">
      <StepGroup title="Copy the code" steps={steps} />
      <StepGroup
        title="Paste it here"
        steps={ON_SUBMIT}
        start={steps.length + 1}
      />
    </div>
  )
}

export function HowToDialog() {
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="mt-3 text-foreground"
          />
        }
      >
        <CircleHelp />
        How to send your page
      </DialogTrigger>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl font-normal tracking-[-0.025em]">
            How to send your page
          </DialogTitle>
          <DialogDescription>
            Copy your page&apos;s code, paste it here, then save. Pick where you
            built it.
          </DialogDescription>
        </DialogHeader>
        <Tabs defaultValue="canvas" className="gap-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="canvas">Gemini Canvas</TabsTrigger>
            <TabsTrigger value="sites">Google Sites</TabsTrigger>
          </TabsList>
          <TabsContent value="canvas">
            <SourceSteps steps={FROM_CANVAS} />
          </TabsContent>
          <TabsContent value="sites">
            <SourceSteps steps={FROM_SITES} />
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
