'use client'
import Link from 'next/link'
import { useUser } from '@auth0/nextjs-auth0/client'
import { useMemo } from 'react'

export function UserNav() {
  const { user } = useUser()
  const isOwner = useMemo(() => {
    const roles = (user?.['https://example.com/roles'] as string[]) || []
    return roles.includes('owner')
  }, [user])
  return (
    <div className="flex items-center gap-3">
      {user ? (<>
        <span className="text-sm">Hi, {user.name}</span>
        {isOwner && <span className="text-xs px-2 py-1 rounded-full bg-emerald-600 text-white">Owner</span>}
        <Link className="underline" href="/api/auth/logout">Logout</Link>
      </>) : (<Link className="underline" href="/api/auth/login">Login</Link>)}
      <Link className="underline" href="/profile">Profile</Link>
    </div>
  )
}
