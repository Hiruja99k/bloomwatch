'use client'

import { motion } from 'framer-motion'

const series = [
  { label: 'Soil Moisture', values: [42,48,45,50,53,52,56,58,55,57,59,60] },
  { label: 'Rainfall (mm)', values: [12,18,9,22,15,28,14,19,11,16,13,21] },
  { label: 'VPD', values: [1.8,1.7,1.9,2.0,1.6,1.7,2.1,2.0,1.8,1.9,2.2,2.0] },
  { label: 'Canopy Temp (°C)', values: [24,25,26,28,27,29,30,28,27,26,25,24] },
]

export default function SparklineGrid() {
  return (
    <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-white/90">Supporting Signals</h3>
        <span className="text-xs text-white/60">Last 12 months</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {series.map((s, i) => (
          <Sparkline key={s.label} label={s.label} values={s.values} delay={i*0.05} />
        ))}
      </div>
    </motion.div>
  )
}

function Sparkline({ label, values, delay }: { label: string; values: number[]; delay: number }) {
  const w = 180
  const h = 48
  const max = Math.max(...values)
  const min = Math.min(...values)
  const pts = values.map((v, i) => {
    const x = (i / (values.length - 1)) * (w - 8) + 4
    const y = h - 6 - ((v - min) / Math.max(1, max - min)) * (h - 12)
    return `${x},${y}`
  }).join(' ')

  const last = values[values.length - 1]
  const first = values[0]
  const up = last >= first

  return (
    <motion.div initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} transition={{delay}} className="border border-white/10 rounded-lg p-3">
      <div className="flex items-center justify-between mb-1">
        <div className="text-xs text-white/70">{label}</div>
        <div className={`text-xs ${up ? 'text-green-400' : 'text-red-400'}`}>{up ? '+ ' : '- '}{Math.abs(last - first).toFixed(1)}</div>
      </div>
      <svg width={w} height={h} className="w-full">
        <polyline fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="2" points={pts} />
        <circle r="2.5" cx={(w-8)+4} cy={h - 6 - ((last - min) / Math.max(1, max - min)) * (h - 12)} fill={up ? '#22c55e' : '#ef4444'} />
      </svg>
    </motion.div>
  )
}


