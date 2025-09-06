'use client'
import { useEffect, useMemo, useState } from 'react'

type SessionUser = { [k: string]: any }

export default function Admin() {
  const [user, setUser] = useState<SessionUser | null>(null)

  useEffect(() => {
    ;(async () => {
      try {
        const res = await fetch('/auth/profile', { credentials: 'include' })
        if (res.ok) {
          const data = await res.json()
          setUser(data?.user ?? null)
        }
      } catch {}
    })()
  }, [])

  const isOwner = useMemo(() => {
    const roles: string[] =
      (user?.['https://example.com/roles'] as string[]) ||
      (user?.roles as string[]) || []
    return roles.map(r => r?.toLowerCase?.()).includes('owner')
  }, [user])

  const [property, setProperty] = useState({ name: 'The Retreat', location: 'Smiths Lake, NSW' })
  if (!user) return <p>Please log in.</p>
  if (!isOwner) return <p>Admins only.</p>

  return (
    <div className="grid gap-8">
      <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 bg-white dark:bg-zinc-900">
        <h3 className="text-xl font-semibold mb-3">Property</h3>
        <label className="grid gap-1 max-w-xl">
          <span>Name</span>
          <input className="px-3 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800" value={property.name} onChange={e=>setProperty({ ...property, name: e.target.value })} />
        </label>
        <label className="grid gap-1 max-w-xl mt-3">
          <span>Location</span>
          <input className="px-3 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800" value={property.location} onChange={e=>setProperty({ ...property, location: e.target.value })} />
        </label>
        <button className="mt-3 px-4 py-2 rounded-2xl bg-blue-600 text-white" onClick={()=>alert('TODO: Save to DB')}>Save</button>
      </section>
    </div>
  )
}
