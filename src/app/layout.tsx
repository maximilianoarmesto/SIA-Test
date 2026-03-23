import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Test SIA Demo',
  description: 'A Next.js application with PostgreSQL, TypeScript, and Docker',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <div className="min-h-screen bg-background text-foreground">
          {children}
        </div>
      </body>
    </html>
  )
}