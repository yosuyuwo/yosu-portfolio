import { X } from "lucide-react"

import { LogoMark } from "@/app/_components/logo-mark"
import { cn } from "@/lib/utils"
import ucSeal from "@/public/ciputra/uc-seal.png"

export const BRAND_LOCKUP_LABEL = "Yosua Yuwono × Universitas Ciputra"

export function BrandLockup({ className }: { className?: string }) {
  return (
    <span className={cn("flex shrink-0 items-center gap-1.5", className)}>
      <LogoMark className="h-5.5 text-current" />
      <X aria-hidden className="size-3.5 text-muted-foreground" />
      <span
        aria-hidden
        className="size-8 bg-current [mask-size:contain] [mask-position:center] [mask-repeat:no-repeat]"
        style={{ maskImage: `url(${ucSeal.src})` }}
      />
    </span>
  )
}
