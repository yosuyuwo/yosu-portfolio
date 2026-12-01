import type { ReactNode } from "react"

import { LogoMark } from "@/app/_components/logo-mark"
import { getStaff } from "@/server/ciputra/viewer"

import { ThemeButton } from "../../../_components/theme-button"

import { AdminNav } from "../_components/admin-nav"
import { NotesButton } from "../_components/notes-button"
import { StatusStrip } from "../_components/status-strip"

export default async function AdminShellLayout({
  children,
}: {
  children: ReactNode
}) {
  const staff = await getStaff()
  const isAdmin = staff?.role === "admin"
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-30 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-4 px-4 md:px-8">
          <span className="flex items-center gap-2.5">
            <LogoMark className="h-5 w-auto text-current" />
            <span className="text-sm font-semibold">
              {isAdmin ? "Admin" : "Judge"}
            </span>
          </span>
          <div className="ml-auto flex items-center gap-2">
            <AdminNav isAdmin={isAdmin} />
            <ThemeButton className="size-9" />
          </div>
        </div>
        {isAdmin && (
          <div className="border-t">
            <div className="mx-auto w-full max-w-6xl px-4 py-2.5 md:px-8">
              <StatusStrip />
            </div>
          </div>
        )}
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-6 pb-24 md:px-8">
        {children}
      </main>
      {isAdmin && <NotesButton />}
    </div>
  )
}
