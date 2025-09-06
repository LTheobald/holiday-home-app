'use client'
import { useEffect, useState } from 'react'

function Panel({ title, children }: any) {
  return (
    <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 bg-white dark:bg-zinc-900">
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      {children}
    </section>
  )
}

export default function Dashboard() {
  const [weather, setWeather] = useState<any>(null)
  useEffect(() => { fetch('/api/mock/weather').then(r=>r.json()).then(setWeather).catch(()=>{}) }, [])
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Panel title="Current Weather">{weather ? <div>{weather.summary} • {weather.temp}°C</div> : 'Loading...'}</Panel>
      <Panel title="Tide Times (nearest beach)"><div>High tide: 06:12 • Low tide: 12:43 (demo)</div></Panel>
      <Panel title="Wi-Fi Details"><div>Network: RetreatGuest • Password: ask-on-arrival (demo)</div></Panel>
      <Panel title="Current Guests"><div>Sarah Chen (7 nights) • 3–10 Sep 2025 (demo)</div></Panel>
    </div>
  )
}
