'use client'

import { motion } from 'framer-motion'

const months = ['Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec','Jan']
const anomalies = [1,3,2,4,5,3,2,1,2,3,1,2]

export default function AnomalyTimeline() {
  const max = Math.max(...anomalies)
  return (
    <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-white/90">Anomaly Timeline</h3>
        <span className="text-xs text-white/60">Events / mo</span>
      </div>
      <div className="grid grid-cols-12 gap-2 items-end h-40">
        {anomalies.map((v, i) => (
          <div key={i} className="flex flex-col items-center gap-1">
            <motion.div initial={{height:0}} animate={{height: `${(v/max)*100}%`}} transition={{delay: i*0.03}} className="w-full bg-red-400/50 border border-red-400/40 rounded"></motion.div>
            <div className="text-[10px] text-white/60">{months[i]}</div>
          </div>
        ))}
      </div>
      <div className="mt-3 text-xs text-white/70 flex justify-between">
        <span>Total: {anomalies.reduce((a,b)=>a+b,0)}</span>
        <span>Peak: {Math.max(...anomalies)}</span>
        <span>Low: {Math.min(...anomalies)}</span>
      </div>
    </motion.div>
  )
}


