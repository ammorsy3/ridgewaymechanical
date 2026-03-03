import React from "react"
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ridgeway Mechanical Plumbing | Atlanta, GA — Free Estimates",
  description: 'Trusted Atlanta plumber since 1985. Sewer line repair, emergency gas leak response, trenchless water line repair, and commercial plumbing. Top 1% nationally. Call (770) 354-4594.',
  keywords: 'plumber Atlanta GA, sewer line repair Atlanta, emergency plumber Atlanta, trenchless water line repair, gas leak Atlanta, Ridgeway Mechanical Plumbing, Atlanta plumbing',
  generator: 'v0.app',
  openGraph: {
    title: "Ridgeway Mechanical Plumbing | Atlanta, GA",
    description: 'Serving Atlanta since 1985. Top 1% nationally with a 95%+ quality score. Free estimates — residential & commercial plumbing experts.',
    type: 'website',
    url: 'https://ridgewaymechanicalplumbing.com',
    siteName: "Ridgeway Mechanical Plumbing",
  },
  icons: {
    icon: '/ridgeway-logo.webp',
    apple: '/ridgeway-logo.webp',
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
        <SpeedInsights />
      </body>
    </html>
  )
}
