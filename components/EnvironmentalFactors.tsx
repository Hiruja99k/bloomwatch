'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

interface EnvironmentalFactor {
  name: string
  value: number
  unit: string
  trend: 'up' | 'down' | 'stable'
  impact: 'positive' | 'negative' | 'neutral'
  description: string
}

const mockFactors: EnvironmentalFactor[] = [
  {
    name: 'Temperature',
    value: 22.5,
    unit: '°C',
    trend: 'up',
    impact: 'positive',
    description: 'Optimal for vegetation growth'
  },
  {
    name: 'Precipitation',
    value: 45.2,
    unit: 'mm',
    trend: 'down',
    impact: 'negative',
    description: 'Below seasonal average'
  },
  {
    name: 'Humidity',
    value: 68,
    unit: '%',
    trend: 'stable',
    impact: 'positive',
    description: 'Favorable moisture levels'
  },
  {
    name: 'Soil Moisture',
    value: 72,
    unit: '%',
    trend: 'up',
    impact: 'positive',
    description: 'Adequate for root systems'
  },
  {
    name: 'Wind Speed',
    value: 8.3,
    unit: 'm/s',
    trend: 'stable',
    impact: 'neutral',
    description: 'Normal atmospheric conditions'
  },
  {
    name: 'Solar Radiation',
    value: 485,
    unit: 'W/m²',
    trend: 'up',
    impact: 'positive',
    description: 'Enhanced photosynthesis potential'
  }
]

export default function EnvironmentalFactors() {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return '↗️'
      case 'down': return '↘️'
      case 'stable': return '→'
      default: return '📊'
    }
  }

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'positive': return 'text-green-400'
      case 'negative': return 'text-red-400'
      case 'neutral': return 'text-blue-400'
      default: return 'text-white/70'
    }
  }

  const getImpactBg = (impact: string) => {
    switch (impact) {
      case 'positive': return 'bg-green-400/10 border-green-400/20'
      case 'negative': return 'bg-red-400/10 border-red-400/20'
      case 'neutral': return 'bg-blue-400/10 border-blue-400/20'
      default: return 'bg-white/5 border-white/20'
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/5 backdrop-blur-sm border border-white/20 rounded-3xl p-8 shadow-xl shadow-black/10"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-light text-white/95 font-serif">Environmental Factors</h3>
        <div className="text-xs text-white/60 font-light">
          {currentTime.toLocaleTimeString()}
        </div>
      </div>

      {/* Current Conditions Summary */}
      <div className="mb-6 p-4 bg-white/5 rounded-2xl border border-white/10">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-light text-white/80">Current Conditions</span>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-xs text-white/60 font-light">Favorable</span>
          </div>
        </div>
        <div className="text-lg font-light text-white/95">
          Optimal conditions for vegetation growth
        </div>
      </div>

      {/* Environmental Factors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {mockFactors.map((factor, index) => (
          <motion.div
            key={factor.name}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className={`p-4 rounded-2xl border backdrop-blur-sm ${getImpactBg(factor.impact)}`}
          >
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm font-light text-white/90">{factor.name}</h4>
              <span className="text-lg">{getTrendIcon(factor.trend)}</span>
            </div>
            
            <div className="mb-3">
              <div className="text-2xl font-light text-white/95">
                {factor.value} <span className="text-sm text-white/60 font-light">{factor.unit}</span>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="text-xs text-white/70 font-light leading-relaxed">
                {factor.description}
              </div>
              <div className="flex items-center justify-between">
                <span className={`text-xs font-light ${getImpactColor(factor.impact)}`}>
                  {factor.impact}
                </span>
                <div className="flex items-center gap-1">
                  <div className={`w-1.5 h-1.5 rounded-full ${getImpactColor(factor.impact).replace('text-', 'bg-')}`}></div>
                  <span className="text-xs text-white/60 font-light">Live</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Environmental Summary */}
      <div className="mt-6 p-4 bg-white/5 rounded-2xl border border-white/10">
        <div className="text-sm text-white/80 font-light leading-relaxed">
          <span className="font-light">Environmental Summary:</span> Current conditions show{' '}
          {mockFactors.filter(f => f.impact === 'positive').length} positive factors,{' '}
          {mockFactors.filter(f => f.impact === 'negative').length} negative factors, and{' '}
          {mockFactors.filter(f => f.impact === 'neutral').length} neutral factors. 
          Overall environmental conditions are conducive to healthy vegetation growth.
        </div>
      </div>
    </motion.div>
  )
}
