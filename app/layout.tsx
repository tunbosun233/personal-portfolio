import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Abdul Qoyyum - Content Creator & Digital Marketer",
  description:
    "Content Creator with 3+ years in Sales & Marketing. I help brands and individuals grow through strategic content focused on visibility, audience growth, and measurable results.",
  keywords: ["content creator", "digital marketing", "sales", "marketing", "personal branding", "content strategy"],
  authors: [{ name: "Abdul Qoyyum" }],
  // Removed generator: "v0.app" to clear branding
  icons: {
    icon: "/favicon.ico", // Points to your standard icon in the public folder
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}