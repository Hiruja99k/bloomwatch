'use client'

import { motion } from 'framer-motion'

const tiles = [
  { label: 'NDVI 7d', value: '+1.2%', up: true },
  { label: 'Intensity 7d', value: '+3.4%', up: true },
  { label: 'Anomalies 7d', value: '-0.6', up: false },
  { label: 'NDVI 30d', value: '+2.1%', up: true },
]

export default function KPIDeltas() {
  return (
    <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-white/90">Rolling KPI Deltas</h3>
        <span className="text-xs text-white/60">Auto</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {tiles.map((t,i) => (
          <motion.div key={t.label} initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} transition={{delay: i*0.05}} className="border border-white/10 rounded-lg p-3 text-center">
            <div className="text-xs text-white/60 mb-1">{t.label}</div>
            <div className={`text-lg ${t.up ? 'text-green-400' : 'text-red-400'}`}>{t.value}</div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}


