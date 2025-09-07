import Link from 'next/link'
import { ReactNode } from 'react'
import { redirect } from 'next/navigation'
import { auth0 } from '@/lib/auth0'
import { AppSidebar } from '@/components/app-sidebar'

export default async function PublicLayout({ children }: { children: ReactNode }) {
  const session = await auth0.getSession()
  const user = session?.user

  if (user) {
    // Logged in → send to the dasgboard
    redirect('/dashboard')
  }

  return (
    <div>
      <header className="p-4 border-b">
        <nav className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="font-semibold">The Retreat</Link>
          <a href="/auth/login?returnTo=/dashboard" className="underline">Log in</a>
        </nav>
      </header>
      <main className="max-w-6xl mx-auto p-6">{children}</main>
    </div>
  )
}