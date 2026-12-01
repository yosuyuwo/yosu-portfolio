"use client"

import { useRouter } from "next/navigation"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { STUDENT_HOME_PATH } from "@/lib/ciputra/presenter"

import { CreateTeamForm } from "./create-team-form"
import { JoinTeamForm } from "./join-team-form"

export function TeamStep() {
  const router = useRouter()
  const enterClass = () => router.replace(STUDENT_HOME_PATH)

  return (
    <Tabs defaultValue="join" className="gap-6">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="join">Join a team</TabsTrigger>
        <TabsTrigger value="create">Create a team</TabsTrigger>
      </TabsList>
      <TabsContent value="join">
        <JoinTeamForm onJoined={enterClass} />
      </TabsContent>
      <TabsContent value="create">
        <CreateTeamForm onCreated={enterClass} />
      </TabsContent>
    </Tabs>
  )
}
