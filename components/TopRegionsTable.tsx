'use client'

import { useMemo, useState } from 'react'

interface Region {
  name: string
  ndvi: number
  change: number
  anomalies: number
}

const regions: Region[] = [
  { name: 'Amazon Basin', ndvi: 0.72, change: 0.03, anomalies: 2 },
  { name: 'Southeast Asia', ndvi: 0.68, change: 0.02, anomalies: 4 },
  { name: 'Great Plains', ndvi: 0.59, change: -0.01, anomalies: 3 },
  { name: 'Siberian Taiga', ndvi: 0.63, change: 0.04, anomalies: 1 },
  { name: 'East Africa', ndvi: 0.61, change: 0.01, anomalies: 5 },
  { name: 'Western Europe', ndvi: 0.57, change: 0.00, anomalies: 2 },
]

type SortKey = keyof Region

export default function TopRegionsTable() {
  const [sortKey, setSortKey] = useState<SortKey>('ndvi')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc')

  const sorted = useMemo(() => {
    return [...regions].sort((a, b) => {
      const val = a[sortKey] < b[sortKey] ? -1 : a[sortKey] > b[sortKey] ? 1 : 0
      return sortDir === 'asc' ? val : -val
    })
  }, [sortKey, sortDir])

  const setSort = (key: SortKey) => {
    if (key === sortKey) setSortDir(sortDir === 'asc' ? 'desc' : 'asc')
    else { setSortKey(key); setSortDir('desc') }
  }

  const header = (label: string, key: SortKey) => (
    <button onClick={() => setSort(key)} className="text-left w-full text-xs text-white/60 hover:text-white">
      {label} {sortKey === key ? (sortDir === 'asc' ? '↑' : '↓') : ''}
    </button>
  )

  return (
    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-white/90">Top Regions</h3>
        <span className="text-xs text-white/60">Sortable</span>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="text-white/70">
            <tr className="border-b border-white/10">
              <th className="py-2 pr-4 font-medium">{header('Region', 'name')}</th>
              <th className="py-2 pr-4 font-medium">{header('NDVI', 'ndvi')}</th>
              <th className="py-2 pr-4 font-medium">{header('Change', 'change')}</th>
              <th className="py-2 pr-0 font-medium">{header('Anomalies', 'anomalies')}</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((r) => (
              <tr key={r.name} className="border-b border-white/5 hover:bg-white/5">
                <td className="py-2 pr-4 text-white/90">{r.name}</td>
                <td className="py-2 pr-4 text-white/80">{r.ndvi.toFixed(2)}</td>
                <td className={`py-2 pr-4 ${r.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>{r.change >= 0 ? '+' : ''}{(r.change * 100).toFixed(0)}%</td>
                <td className="py-2 pr-0 text-white/80">{r.anomalies}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}


