import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Wall Street - Turn TikTok Views Into Monthly Income",
  description:
    "Learn how creators are earning $100–$1,000+ every month from short videos — even if they live outside eligible countries.",
  generator: "v0.app",
  openGraph: {
    title: "Wall Street - Turn TikTok Views Into Monthly Income",
    description:
      "Learn how creators are earning $100–$1,000+ every month from short videos — even if they live outside eligible countries.",
    images: [
      {
        url: "/images/821baff5-7a67-4164-a8f1.jpeg",
        width: 1200,
        height: 630,
        alt: "Wall Street Creator Community",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wall Street - Turn TikTok Views Into Monthly Income",
    description:
      "Learn how creators are earning $100–$1,000+ every month from short videos — even if they live outside eligible countries.",
    images: ["/images/821baff5-7a67-4164-a8f1.jpeg"],
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#1a1a2e",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
