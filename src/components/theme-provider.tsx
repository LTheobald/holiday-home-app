'use client'
import { ReactNode, useEffect, useState } from 'react'

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark')
  useEffect(() => { const s = localStorage.getItem('theme'); if (s==='light'||s==='dark') setTheme(s) }, [])
  useEffect(() => { document.documentElement.classList.toggle('dark', theme==='dark'); localStorage.setItem('theme', theme) }, [theme])
  return (
    <div>
      <button aria-label="Toggle theme" className="fixed right-4 bottom-4 px-3 py-2 bg-zinc-200 dark:bg-zinc-800 rounded-2xl" onClick={()=>setTheme(theme==='dark'?'light':'dark')}>
        {theme === 'dark' ? 'Light' : 'Dark'} mode
      </button>
      {children}
    </div>
  )
}
