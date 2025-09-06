'use client'
import { useEffect, useState } from 'react'

type SessionUser = { name?: string; email?: string }

export default function Profile() {
    const [user, setUser] = useState<SessionUser | null>(null)
    const [name, setName] = useState('')
    const [phone, setPhone] = useState('')
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        ;(async () => {
            try {
                const res = await fetch('/auth/profile', { credentials: 'include' })
                if (res.ok) {
                    const data = await res.json()
                    setUser(data?.user ?? null)
                    setName(data?.user?.name ?? '')
                } else {
                    setUser(null)
                }
            } catch {
                setUser(null)
            } finally {
                setLoading(false)
            }
        })()
    }, [])

    if (loading) return <p>Loading…</p>
    if (!user) return <p>Please log in.</p>

    return (
        <div className="max-w-xl grid gap-4">
            <h2 className="text-2xl font-semibold">Your Profile</h2>
            <label className="grid gap-1">
                <span>Name</span>
                <input
                    className="px-3 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800"
                    value={name}
                    onChange={e=>setName(e.target.value)}
                />
            </label>
            <label className="grid gap-1">
                <span>Phone</span>
                <input
                    className="px-3 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800"
                    value={phone}
                    onChange={e=>setPhone(e.target.value)}
                />
            </label>
            <button className="justify-self-start px-4 py-2 rounded-2xl bg-blue-600 text-white">Save</button>
        </div>
    )
}