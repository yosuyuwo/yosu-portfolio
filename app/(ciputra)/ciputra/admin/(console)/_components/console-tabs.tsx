"use client"

import type { ReactNode } from "react"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

type Props = {
  label: string
  projector: ReactNode
  timer: ReactNode
  children: ReactNode
}

export function ConsoleTabs({ label, projector, timer, children }: Props) {
  return (
    <Tabs defaultValue="main" className="gap-0">
      <div className="z-10 flex flex-col gap-4 pb-3 lg:sticky lg:top-36 lg:bg-[linear-gradient(to_bottom,var(--background)_calc(100%-1.5rem),transparent)] lg:pb-6 lg:before:absolute lg:before:inset-x-0 lg:before:bottom-full lg:before:h-10 lg:before:bg-background">
        {projector}
        <TabsList className="grid w-full grid-cols-2 squircle-around-1 p-1 group-data-horizontal/tabs:h-10">
          <TabsTrigger value="main" className="squircle">
            {label}
          </TabsTrigger>
          <TabsTrigger value="timer" className="squircle">
            Timer
          </TabsTrigger>
        </TabsList>
      </div>
      <TabsContent value="main" className="flex flex-col gap-3">
        {children}
      </TabsContent>
      <TabsContent value="timer" className="flex flex-col gap-4">
        {timer}
      </TabsContent>
    </Tabs>
  )
}
