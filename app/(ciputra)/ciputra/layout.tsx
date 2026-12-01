import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono, Gelasio } from "next/font/google"
import type { ReactNode } from "react"

import "@/app/globals.css"
import { SmoothScroll } from "@/app/_components/smooth-scroll"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { TRPCReactProvider } from "@/lib/trpc/client"
import { siteTitle, type CiputraSite } from "@/lib/ciputra/host"
import { cn } from "@/lib/utils"
import { getRequestSite } from "@/server/ciputra/site"

import { QuickNotifications } from "./_components/quick-notification"
import { SiteProvider } from "./_components/site-provider"

const fontSans = Geist({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" })

const fontSerif = Gelasio({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
})

// clears the student bottom nav on phones
const MOBILE_TOAST_BOTTOM = "calc(5rem + env(safe-area-inset-bottom))"

const SITE_HOST_LABELS: Record<CiputraSite, string> = {
  ciputra: "Ciputra",
  uc: "UC",
}

export async function generateMetadata(): Promise<Metadata> {
  const site = (await getRequestSite()) ?? "ciputra"
  const title = siteTitle(site)
  return {
    title: {
      default: `${title} · ${SITE_HOST_LABELS[site]}`,
      template: `%s · ${title}`,
    },
    description: `Live slides and mini hackathon for the ${title} guest class.`,
    robots: { index: false, follow: false },
  }
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
}

export default async function CiputraRootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const site = (await getRequestSite()) ?? "ciputra"
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={cn(
        "font-sans antialiased",
        fontSans.variable,
        fontMono.variable,
        fontSerif.variable
      )}
    >
      {/* extensions such as Grammarly inject attributes on <body> before hydration */}
      <body
        suppressHydrationWarning
        className="min-h-dvh selection:bg-brand selection:text-background"
      >
        <noscript>
          <style>{"[data-welcome]{visibility:visible}"}</style>
        </noscript>
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-50 grain opacity-[0.05] mix-blend-multiply dark:opacity-[0.07] dark:mix-blend-screen print:hidden"
        />
        <SmoothScroll />
        <ThemeProvider>
          <TRPCReactProvider>
            <TooltipProvider>
              <SiteProvider site={site}>{children}</SiteProvider>
            </TooltipProvider>
            <Toaster
              position="bottom-right"
              mobileOffset={{ bottom: MOBILE_TOAST_BOTTOM }}
            />
            <QuickNotifications />
          </TRPCReactProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
