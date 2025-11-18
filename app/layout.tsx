import type { Metadata } from "next"
import "@/styles/globals.scss"
import Navigation from "@/components/Navigation"
import { UIProvider } from "../lib/ui"

export const metadata: Metadata = {
  title: "Oriana Sanabria",
  description: "Front-End Developer Portfolio",
  icons: {
    icon: "/favicon.ico",
    apple: [
      { url: '/apple-touch-icon.png' },
    ]
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <UIProvider>
          <Navigation />
          <main>{children}</main>
        </UIProvider>
      </body>
    </html >
  )
}
