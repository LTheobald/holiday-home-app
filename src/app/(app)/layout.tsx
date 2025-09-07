import { ReactNode } from 'react'
import { redirect } from 'next/navigation'
import { auth0 } from '@/lib/auth0'

export default async function AppLayout({ children }: { children: ReactNode }) {
  const session = await auth0.getSession()
  const user = session?.user

  if (!user) {
    // Not logged in → send back to the welcome page
    redirect('/')
  }

  // Optional: shape a small user object for client components
  const sidebarUser = {
    name: user.name ?? null,
    email: user.email ?? null,
    avatar: (user as any)?.picture ?? null,
  }

  return (
    <div className="flex min-h-screen">
      {/* Shared app chrome (sidebar/header) */}
      {/* <AppSidebar user={sidebarUser} /> */}
      <div className="flex-1">
        <header className="p-4 border-b flex items-center justify-between">
          <div>Dashboard</div>
          <a href="/auth/logout" className="underline">Log out</a>
        </header>
        <main className="p-6">{children}</main>
      </div>
    </div>
  )
}