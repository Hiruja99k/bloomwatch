'use client'

import { motion } from 'framer-motion'

const alerts = [
  { type: 'Drought stress', count: 3 },
  { type: 'Early bloom', count: 2 },
  { type: 'Heatwave', count: 1 },
  { type: 'Flood risk', count: 1 },
]

export default function AlertsSummary() {
  const total = alerts.reduce((a,b)=>a+b.count,0)
  return (
    <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-white/90">Alerts Summary</h3>
        <span className="text-xs text-white/60">Total {total}</span>
      </div>
      <div className="space-y-2">
        {alerts.map((a, i) => (
          <motion.div key={a.type} initial={{opacity:0, x:-8}} animate={{opacity:1,x:0}} transition={{delay:i*0.05}} className="flex items-center justify-between border border-white/10 rounded-lg p-2">
            <div className="text-xs text-white/80">{a.type}</div>
            <div className="text-xs text-white/60">{a.count}</div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}


