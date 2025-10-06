'use client'

import { motion } from 'framer-motion'

const bloomMilestones = [
  { label: 'First Blooms', date: 'Mar 15', confidence: 0.85, phase: 'Early Spring', species: 'Temperate species' },
  { label: 'Peak Bloom', date: 'Apr 22', confidence: 0.78, phase: 'Mid Spring', species: 'Broadleaf trees' },
  { label: 'Late Blooms', date: 'May 18', confidence: 0.72, phase: 'Late Spring', species: 'Perennial flowers' },
]

export default function PhenologyMilestones() {
  return (
    <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-white/90">Bloom Phenology</h3>
        <span className="text-xs text-white/60">NASA-tracked</span>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {bloomMilestones.map((m, i) => (
          <motion.div key={m.label} initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} transition={{delay:i*0.05}} className="border border-white/10 rounded-lg p-3 text-center">
            <div className="text-xs text-white/60 mb-1">{m.phase}</div>
            <div className="text-sm text-white/90 font-medium mb-1">{m.label}</div>
            <div className="text-lg text-white/95 font-semibold">{m.date}</div>
            <div className="text-[10px] text-blue-300 mb-2">{m.species}</div>
            <div className="mt-2 h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-blue-400" style={{width: `${Math.round(m.confidence*100)}%`}}></div>
            </div>
            <div className="text-[10px] text-white/60 mt-1">NASA confidence {Math.round(m.confidence*100)}%</div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}


