"use client"

import { useMutation } from "@tanstack/react-query"
import { ChevronDown, LogOut } from "lucide-react"
import { useRouter } from "next/navigation"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { authClient } from "@/lib/ciputra/auth-client"
import { PRESENTER_LOGIN_PATH } from "@/lib/ciputra/presenter"

import { StudentAvatar } from "../../_components/student-avatar"

const JUDGE_COLOR = "var(--color-brand)"

export function JudgeMenu({ name }: { name: string }) {
  const router = useRouter()
  const signOut = useMutation({
    mutationFn: () => authClient.signOut(),
    onSuccess: () => {
      router.replace(PRESENTER_LOGIN_PATH)
      router.refresh()
    },
  })

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="tap-scale flex h-10 max-w-56 items-center gap-2 squircle border bg-background py-1 pr-3 pl-1 text-sm font-medium transition-[background-color,box-shadow] duration-fast outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 data-popup-open:bg-muted">
        <StudentAvatar name={name} color={JUDGE_COLOR} />
        <span className="ml-1 truncate">{name}</span>
        <ChevronDown
          aria-hidden
          className="size-4 shrink-0 text-muted-foreground"
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64 squircle-around-2 p-2">
        <div className="px-2 pt-1 pb-3">
          <p className="truncate font-medium">{name}</p>
          <p className="text-sm text-muted-foreground">Judge</p>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          variant="destructive"
          className="squircle"
          disabled={signOut.isPending}
          onClick={() => signOut.mutate()}
        >
          <LogOut /> Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
