'use client'

import { useMemo, useState } from 'react'

interface Row {
  region: string
  date: string
  ndvi: number
  moisture: number
  anomaly: boolean
}

const rows: Row[] = Array.from({ length: 60 }).map((_, i) => ({
  region: ['Amazon Basin', 'Southeast Asia', 'Great Plains', 'Siberian Taiga'][i % 4],
  date: `2025-09-${String((i % 30) + 1).padStart(2, '0')}`,
  ndvi: 0.5 + Math.random() * 0.2,
  moisture: 20 + Math.random() * 40,
  anomaly: Math.random() < 0.2,
}))

export default function DataExplorer() {
  const [query, setQuery] = useState('')
  const [onlyAnomalies, setOnlyAnomalies] = useState(false)
  const [page, setPage] = useState(1)
  const pageSize = 8

  const filtered = useMemo(() => {
    let data = rows
    if (query) data = data.filter((r) => r.region.toLowerCase().includes(query.toLowerCase()))
    if (onlyAnomalies) data = data.filter((r) => r.anomaly)
    return data
  }, [query, onlyAnomalies])

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize))
  const pageRows = filtered.slice((page - 1) * pageSize, page * pageSize)

  const exportCsv = () => {
    const header = 'region,date,ndvi,moisture,anomaly\n'
    const body = filtered.map((r) => `${r.region},${r.date},${r.ndvi.toFixed(2)},${r.moisture.toFixed(0)},${r.anomaly}`).join('\n')
    const blob = new Blob([header + body], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'data-export.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-white/90">Data Explorer</h3>
        <div className="flex items-center gap-2">
          <button onClick={exportCsv} className="text-xs px-2 py-1 rounded bg-white/10 text-white/80 hover:bg-white/20">Export CSV</button>
        </div>
      </div>

      <div className="flex items-center gap-3 mb-3">
        <input
          value={query}
          onChange={(e) => { setQuery(e.target.value); setPage(1) }}
          placeholder="Filter by region..."
          className="w-64 bg-transparent border border-white/15 rounded px-2 py-1 text-sm text-white/90 placeholder-white/40 outline-none"
        />
        <label className="text-xs text-white/80 flex items-center gap-2">
          <input type="checkbox" checked={onlyAnomalies} onChange={(e) => { setOnlyAnomalies(e.target.checked); setPage(1) }} />
          Only anomalies
        </label>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="text-white/70">
            <tr className="border-b border-white/10">
              <th className="py-2 pr-4 text-left font-medium">Region</th>
              <th className="py-2 pr-4 text-left font-medium">Date</th>
              <th className="py-2 pr-4 text-left font-medium">NDVI</th>
              <th className="py-2 pr-4 text-left font-medium">Moisture</th>
              <th className="py-2 pr-0 text-left font-medium">Anomaly</th>
            </tr>
          </thead>
          <tbody>
            {pageRows.map((r, idx) => (
              <tr key={idx} className="border-b border-white/5 hover:bg-white/5">
                <td className="py-2 pr-4 text-white/90">{r.region}</td>
                <td className="py-2 pr-4 text-white/70">{r.date}</td>
                <td className="py-2 pr-4 text-white/80">{r.ndvi.toFixed(2)}</td>
                <td className="py-2 pr-4 text-white/80">{r.moisture.toFixed(0)}%</td>
                <td className={`py-2 pr-0 ${r.anomaly ? 'text-red-400' : 'text-white/60'}`}>{r.anomaly ? 'Yes' : 'No'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between mt-3 text-xs text-white/70">
        <span>Page {page} of {pageCount}</span>
        <div className="flex gap-2">
          <button disabled={page===1} onClick={() => setPage((p) => Math.max(1, p-1))} className="px-2 py-1 rounded bg-white/10 disabled:opacity-40">Prev</button>
          <button disabled={page===pageCount} onClick={() => setPage((p) => Math.min(pageCount, p+1))} className="px-2 py-1 rounded bg-white/10 disabled:opacity-40">Next</button>
        </div>
      </div>
    </div>
  )
}


