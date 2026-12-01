import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { staffHomePath } from "@/lib/ciputra/presenter"
import { getStaff } from "@/server/ciputra/viewer"

import { LoginForm } from "./_components/login-form"

export const metadata: Metadata = { title: "Admin sign-in" }

export default async function PresenterLoginPage() {
  const staff = await getStaff()
  if (staff) redirect(staffHomePath(staff.role))

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-sm flex-col justify-center gap-8 px-5">
      <h1 className="font-serif text-4xl font-normal tracking-[-0.025em]">
        Admin
      </h1>
      <LoginForm />
    </main>
  )
}
