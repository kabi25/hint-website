import React from "react"
import type { Metadata } from 'next'
import { Inter, JetBrains_Mono, Source_Serif_4 } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({
  subsets: ["latin"],
  variable: '--font-inter'
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: '--font-jetbrains'
});

const sourceSerif4 = Source_Serif_4({
  subsets: ["latin"],
  variable: '--font-serif',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'HireAI - Hiring, at the speed of email',
  description: 'AI that turns your inbox into a ranked shortlist. Forward your candidate emails, get a reasoned ranking. Built in Malaysia, tuned to how your team actually decides.',
  generator: 'v0.app',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${inter.variable} ${jetbrainsMono.variable} ${sourceSerif4.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
