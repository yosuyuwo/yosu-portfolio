import type { ReactNode } from "react"

import { ChatSheet } from "@/app/_components/chat/mobile-sheet"
import { ContactDialog } from "@/app/_components/contact-dialog"
import { IntroOverlay } from "@/app/_components/intro-overlay"
import { ChatPanelProvider } from "@/app/_hooks/use-chat-panel"
import { ContactDialogProvider } from "@/app/_hooks/use-contact-dialog"

export default function MainLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <ContactDialogProvider>
      <ChatPanelProvider>
        <IntroOverlay />
        {children}
        <ContactDialog />
        <ChatSheet />
      </ChatPanelProvider>
    </ContactDialogProvider>
  )
}
