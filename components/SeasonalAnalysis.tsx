'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

interface SeasonalData {
  month: string
  ndvi: number
  evi: number
  intensity: number
  temperature: number
  precipitation: number
}

const mockSeasonalData: SeasonalData[] = [
  { month: 'Jan', ndvi: 0.45, evi: 0.38, intensity: 55, temperature: 2, precipitation: 45 },
  { month: 'Feb', ndvi: 0.52, evi: 0.44, intensity: 65, temperature: 5, precipitation: 38 },
  { month: 'Mar', ndvi: 0.68, evi: 0.58, intensity: 78, temperature: 12, precipitation: 52 },
  { month: 'Apr', ndvi: 0.75, evi: 0.65, intensity: 85, temperature: 18, precipitation: 48 },
  { month: 'May', ndvi: 0.82, evi: 0.72, intensity: 92, temperature: 22, precipitation: 65 },
  { month: 'Jun', ndvi: 0.78, evi: 0.68, intensity: 88, temperature: 25, precipitation: 58 },
  { month: 'Jul', ndvi: 0.72, evi: 0.62, intensity: 82, temperature: 28, precipitation: 42 },
  { month: 'Aug', ndvi: 0.65, evi: 0.55, intensity: 75, temperature: 26, precipitation: 38 },
  { month: 'Sep', ndvi: 0.58, evi: 0.48, intensity: 68, temperature: 20, precipitation: 55 },
  { month: 'Oct', ndvi: 0.48, evi: 0.38, intensity: 58, temperature: 15, precipitation: 48 },
  { month: 'Nov', ndvi: 0.42, evi: 0.32, intensity: 52, temperature: 8, precipitation: 42 },
  { month: 'Dec', ndvi: 0.45, evi: 0.35, intensity: 55, temperature: 4, precipitation: 38 }
]

export default function SeasonalAnalysis() {
  const [selectedMetric, setSelectedMetric] = useState<'ndvi' | 'evi' | 'intensity'>('intensity')

  const getMetricColor = (metric: string) => {
    switch (metric) {
      case 'ndvi': return 'text-blue-400'
      case 'evi': return 'text-green-400'
      case 'intensity': return 'text-yellow-400'
      default: return 'text-white/70'
    }
  }

  const getMetricLabel = (metric: string) => {
    switch (metric) {
      case 'ndvi': return 'NDVI'
      case 'evi': return 'EVI'
      case 'intensity': return 'Intensity'
      default: return metric
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/5 backdrop-blur-sm border border-white/20 rounded-3xl p-8 shadow-xl shadow-black/10"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-light text-white/95 font-serif">Seasonal Patterns</h3>
        <div className="flex gap-2">
          {(['ndvi', 'evi', 'intensity'] as const).map((metric) => (
            <button
              key={metric}
              onClick={() => setSelectedMetric(metric)}
              className={`px-3 py-1 rounded-xl text-xs font-light transition-all duration-300 ${
                selectedMetric === metric
                  ? 'bg-white/15 text-white/95 border border-white/30'
                  : 'bg-white/5 text-white/70 border border-white/20 hover:bg-white/10'
              }`}
            >
              {getMetricLabel(metric)}
            </button>
          ))}
        </div>
      </div>

      {/* Seasonal Chart */}
      <div className="mb-6">
        <div className="flex items-end justify-between h-32 mb-4">
          {mockSeasonalData.map((data, index) => {
            const value = data[selectedMetric]
            const maxValue = Math.max(...mockSeasonalData.map(d => d[selectedMetric]))
            const height = (value / maxValue) * 100
            
            return (
              <motion.div
                key={data.month}
                initial={{ height: 0 }}
                animate={{ height: `${height}%` }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className={`flex-1 mx-1 rounded-t-lg ${
                  selectedMetric === 'ndvi' ? 'bg-blue-400/60' :
                  selectedMetric === 'evi' ? 'bg-green-400/60' : 'bg-yellow-400/60'
                } backdrop-blur-sm`}
              />
            )
          })}
        </div>
        
        <div className="flex justify-between text-xs text-white/60 font-light">
          {mockSeasonalData.map((data) => (
            <span key={data.month}>{data.month}</span>
          ))}
        </div>
      </div>

      {/* Key Insights */}
      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-3 bg-white/5 rounded-2xl">
            <div className="text-lg font-light text-white/95">
              {Math.max(...mockSeasonalData.map(d => d[selectedMetric])).toFixed(2)}
            </div>
            <div className="text-xs text-white/60 font-light">Peak</div>
          </div>
          <div className="text-center p-3 bg-white/5 rounded-2xl">
            <div className="text-lg font-light text-white/95">
              {Math.min(...mockSeasonalData.map(d => d[selectedMetric])).toFixed(2)}
            </div>
            <div className="text-xs text-white/60 font-light">Low</div>
          </div>
          <div className="text-center p-3 bg-white/5 rounded-2xl">
            <div className="text-lg font-light text-white/95">
              {(mockSeasonalData.reduce((sum, d) => sum + d[selectedMetric], 0) / mockSeasonalData.length).toFixed(2)}
            </div>
            <div className="text-xs text-white/60 font-light">Avg</div>
          </div>
        </div>

        <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
          <div className="text-sm text-white/80 font-light leading-relaxed">
            <span className="font-light">Seasonal Insight:</span> The {getMetricLabel(selectedMetric)} shows a{' '}
            {selectedMetric === 'intensity' ? 'strong seasonal pattern' : 'clear vegetation cycle'} with peak activity in{' '}
            {mockSeasonalData.find(d => d[selectedMetric] === Math.max(...mockSeasonalData.map(d => d[selectedMetric])))?.month} and{' '}
            {selectedMetric === 'intensity' ? 'dormant periods' : 'reduced activity'} during winter months.
          </div>
        </div>
      </div>
    </motion.div>
  )
}
