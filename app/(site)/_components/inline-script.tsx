"use client"

import { INLINE_SCRIPT_TYPE } from "@/lib/inline-script"

type Props = {
  code: string
}

export function InlineScript({ code }: Props) {
  return (
    <script
      suppressHydrationWarning
      type={INLINE_SCRIPT_TYPE}
      dangerouslySetInnerHTML={{ __html: code }}
    />
  )
}
