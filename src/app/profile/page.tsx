'use client'
import { useUser } from '@auth0/nextjs-auth0/client'
import { useState } from 'react'

export default function Profile() {
  const { user } = useUser()
  const [name, setName] = useState(user?.name ?? '')
  const [phone, setPhone] = useState('')
  return (
    <div className="max-w-xl grid gap-4">
      <h2 className="text-2xl font-semibold">Your Profile</h2>
      <label className="grid gap-1">
        <span>Name</span>
        <input className="px-3 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800" value={name} onChange={e=>setName(e.target.value)} />
      </label>
      <label className="grid gap-1">
        <span>Phone</span>
        <input className="px-3 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800" value={phone} onChange={e=>setPhone(e.target.value)} />
      </label>
      <button className="justify-self-start px-4 py-2 rounded-2xl bg-blue-600 text-white">Save</button>
    </div>
  )
}
