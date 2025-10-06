'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
// Icons removed for a clean, professional look

interface DataSource {
  name: string
  status: 'online' | 'offline' | 'degraded'
  lastUpdate: string
  quality: number
  latency: number
}

const mockDataSources: DataSource[] = [
  {
    name: 'Landsat 8',
    status: 'online',
    lastUpdate: '2 min ago',
    quality: 95,
    latency: 120
  },
  {
    name: 'Sentinel-2',
    status: 'online',
    lastUpdate: '1 min ago',
    quality: 98,
    latency: 85
  },
  {
    name: 'MODIS',
    status: 'degraded',
    lastUpdate: '15 min ago',
    quality: 78,
    latency: 340
  },
  {
    name: 'NOAA AVHRR',
    status: 'online',
    lastUpdate: '3 min ago',
    quality: 92,
    latency: 200
  }
]

export default function DataQualityStatus() {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'text-green-400'
      case 'offline': return 'text-red-400'
      case 'degraded': return 'text-yellow-400'
      default: return 'text-white/70'
    }
  }

  // Removed status icon mapping

  const overallQuality = Math.round(
    mockDataSources.reduce((sum, source) => sum + source.quality, 0) / mockDataSources.length
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/5 backdrop-blur-sm border border-white/20 rounded-xl p-4 shadow-lg"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h3 className="text-lg font-semibold text-white/95">Data Quality</h3>
        </div>
        <div className="text-xs text-white/60">
          {currentTime.toLocaleTimeString()}
        </div>
      </div>

      {/* Overall Quality Indicator */}
      <div className="mb-4 p-3 bg-white/5 rounded-lg border border-white/10">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-white/80">Overall Quality</span>
          <span className="text-lg font-semibold text-white/95">{overallQuality}%</span>
        </div>
        <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${overallQuality}%` }}
            transition={{ duration: 1, delay: 0.5 }}
            className={`h-full rounded-full ${
              overallQuality >= 90 ? 'bg-green-400' :
              overallQuality >= 70 ? 'bg-yellow-400' : 'bg-red-400'
            }`}
          />
        </div>
      </div>

      {/* Data Sources */}
      <div className="space-y-2">
        {mockDataSources.slice(0, 3).map((source, index) => (
          <motion.div
            key={source.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center justify-between p-2 bg-white/5 rounded-lg border border-white/10"
          >
            <div className="flex items-center gap-2">
              <div>
                <div className="text-sm font-medium text-white/90">{source.name}</div>
                <div className="text-xs text-white/60">{source.lastUpdate}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <div className="text-xs text-white/80 font-medium">{source.quality}%</div>
                <div className="text-xs text-white/60">{source.latency}ms</div>
              </div>
              <div className={`w-2 h-2 rounded-full ${getStatusColor(source.status).replace('text-', 'bg-')}`}></div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* System Status */}
      <div className="mt-4 pt-3 border-t border-white/10">
        <div className="flex items-center justify-between text-xs text-white/60">
          <span>System Status: Operational</span>
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div>
            <span>All systems normal</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
