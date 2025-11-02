import type { Metadata } from "next"
import React from "react"

import "../globals.css"

export const metadata: Metadata = {
  title: "Candidate Code",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <main className="flex min-h-screen w-full max-w-7xl mx-auto flex-col items-center justify-between py-8 px-16 bg-white dark:bg-black sm:items-start">
          {children}
        </main>
      </body>
    </html>
  )
}
