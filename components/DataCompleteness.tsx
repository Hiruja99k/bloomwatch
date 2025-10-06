'use client'

import { motion } from 'framer-motion'

const regions = [
  { name: 'North America', coverage: 0.92 },
  { name: 'Europe', coverage: 0.88 },
  { name: 'Asia', coverage: 0.81 },
  { name: 'Africa', coverage: 0.74 },
]

export default function DataCompleteness() {
  return (
    <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-white/90">Data Completeness</h3>
        <span className="text-xs text-white/60">Coverage</span>
      </div>
      <div className="space-y-3">
        {regions.map((r, i) => (
          <motion.div key={r.name} initial={{opacity:0,x:-8}} animate={{opacity:1,x:0}} transition={{delay:i*0.05}}>
            <div className="flex items-center justify-between text-xs text-white/70 mb-1">
              <span>{r.name}</span>
              <span>{Math.round(r.coverage*100)}%</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-blue-400" style={{width: `${r.coverage*100}%`}}></div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}


