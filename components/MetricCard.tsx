'use client'

import { motion } from 'framer-motion'

interface MetricCardProps {
  title: string
  value: string
  trend: string
  status: 'healthy' | 'growing' | 'excellent' | 'positive' | 'warning' | 'critical' | 'blooming' | 'diverse'
}

export default function MetricCard({ title, value, trend, status }: MetricCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'text-green-400'
      case 'growing': return 'text-blue-400'
      case 'excellent': return 'text-emerald-400'
      case 'positive': return 'text-lime-400'
      case 'warning': return 'text-yellow-400'
      case 'critical': return 'text-red-400'
      case 'blooming': return 'text-pink-400'
      case 'diverse': return 'text-purple-400'
      default: return 'text-white/70'
    }
  }

  // Icons removed for a clean, professional style

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.02, y: -2 }}
      className="bg-white/5 backdrop-blur-sm border border-white/20 rounded-xl p-4 shadow-lg hover:shadow-xl transition-all duration-300"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-medium text-white/80">{title}</h3>
        </div>
        <div className={`text-xs font-medium px-2 py-1 rounded-full bg-white/10 ${getStatusColor(status)}`}>
          {status}
        </div>
      </div>
      
      <div className="space-y-1">
        <div className="text-2xl font-semibold text-white/95">
          {value}
        </div>
        <div className="flex items-center gap-2">
          <span className={`text-sm font-medium ${getStatusColor(status)}`}>
            {trend}
          </span>
          <span className="text-xs text-white/60">
            vs last month
          </span>
        </div>
      </div>
    </motion.div>
  )
}
