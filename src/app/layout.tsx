import './globals.css'
import { ReactNode } from 'react'
import { ThemeProvider } from '@/components/theme-provider'

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
        <ThemeProvider>
          <main className="max-w-6xl mx-auto p-4">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  )
}
