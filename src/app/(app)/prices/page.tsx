const tiers = [
  { id: 'friends', label: 'Friends', discount: 0 },
  { id: 'family', label: 'Family', discount: 10 },
  { id: 'close', label: 'Close Family', discount: 40 },
  { id: 'owners', label: 'Owners', discount: 100 },
]
const base = { high: 300, low: 180 }

export default function Prices() {
  return (
    <div className="grid gap-6">
      <h2 className="text-2xl font-semibold">Pricing</h2>
      <table className="min-w-[480px] border-collapse overflow-hidden rounded-2xl">
        <thead className="bg-zinc-100 dark:bg-zinc-800">
          <tr><th className="text-left p-3">Level</th><th className="text-left p-3">High Season /night</th><th className="text-left p-3">Low Season /night</th></tr>
        </thead>
        <tbody>
          {tiers.map(t => {
            const high = Math.max(0, Math.round(base.high * (1 - t.discount/100)))
            const low = Math.max(0, Math.round(base.low * (1 - t.discount/100)))
            return (<tr key={t.id} className="border-b border-zinc-200 dark:border-zinc-800"><td className="p-3">{t.label}</td><td className="p-3">£{high}</td><td className="p-3">£{low}</td></tr>)
          })}
        </tbody>
      </table>
    </div>
  )
}
