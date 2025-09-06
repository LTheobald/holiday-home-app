import './globals.css'
import { ReactNode } from 'react'
import Link from 'next/link'
import { ThemeProvider } from '@/components/theme-provider'
import { UserNav } from '@/components/user-nav'

export const metadata = { title: 'Holiday Home', description: 'Family holiday home manager' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
        <ThemeProvider>
          <header className="sticky top-0 z-40 border-b border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/70 backdrop-blur">
            <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
              <nav className="flex items-center gap-4">
                <Link className="font-semibold" href="/">The Retreat</Link>
                <Link href="/dashboard">Dashboard</Link>
                <Link href="/calendar">Calendar</Link>
                <Link href="/prices">Prices</Link>
                <Link href="/admin">Admin</Link>
              </nav>
              <UserNav />
            </div>
          </header>
          <main className="max-w-6xl mx-auto p-4">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  )
}
