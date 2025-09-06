'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'

type SessionUser = { name?: string; email?: string; [k: string]: any }

export function UserNav() {
  const [user, setUser] = useState<SessionUser | null>(null)

  useEffect(() => {
    let mounted = true
    ;(async () => {
      try {
        const res = await fetch('/auth/profile', { credentials: 'include' })
        if (res.ok) {
          const data = await res.json()
          if (mounted) setUser(data?.user ?? null)
        } else if (mounted) setUser(null)
      } catch { if (mounted) setUser(null) }
    })()
    return () => { mounted = false }
  }, [])

  const isOwner = (() => {
    const roles: string[] =
      (user?.['https://example.com/roles'] as string[]) ||
      (user?.roles as string[]) || []
    return roles.map(r => r?.toLowerCase?.()).includes('owner')
  })()

  return (
    <div className="flex items-center gap-3">
      {user ? (
        <>
          <span className="text-sm">Hi, {user.name || user.email}</span>
          {isOwner && <span className="text-xs px-2 py-1 rounded-full bg-emerald-600 text-white">Owner</span>}
          <a className="underline" href="/auth/logout">Logout</a>
        </>
      ) : (
        <a className="underline" href="/auth/login">Login</a>
      )}
      <Link className="underline" href="/profile">Profile</Link>
    </div>
  )
}
