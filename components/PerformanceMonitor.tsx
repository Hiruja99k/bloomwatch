'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

interface PerformanceMetric {
  name: string
  value: number
  unit: string
  target: number
  status: 'excellent' | 'good' | 'warning' | 'critical'
  trend: 'up' | 'down' | 'stable'
}

const mockMetrics: PerformanceMetric[] = [
  {
    name: 'Data Processing Speed',
    value: 2.3,
    unit: 'GB/s',
    target: 2.0,
    status: 'excellent',
    trend: 'up'
  },
  {
    name: 'API Response Time',
    value: 145,
    unit: 'ms',
    target: 200,
    status: 'excellent',
    trend: 'down'
  },
  {
    name: 'Memory Usage',
    value: 68,
    unit: '%',
    target: 80,
    status: 'good',
    trend: 'stable'
  },
  {
    name: 'CPU Utilization',
    value: 45,
    unit: '%',
    target: 70,
    status: 'excellent',
    trend: 'stable'
  },
  {
    name: 'Storage Capacity',
    value: 78,
    unit: '%',
    target: 85,
    status: 'warning',
    trend: 'up'
  },
  {
    name: 'Network Latency',
    value: 12,
    unit: 'ms',
    target: 20,
    status: 'excellent',
    trend: 'down'
  }
]

export default function PerformanceMonitor() {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [isOptimizing, setIsOptimizing] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const optimizationInterval = setInterval(() => {
      setIsOptimizing(true)
      setTimeout(() => setIsOptimizing(false), 3000)
    }, 60000) // Optimize every minute
    return () => clearInterval(optimizationInterval)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent': return 'text-green-400 bg-green-400/10 border-green-400/20'
      case 'good': return 'text-blue-400 bg-blue-400/10 border-blue-400/20'
      case 'warning': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20'
      case 'critical': return 'text-red-400 bg-red-400/10 border-red-400/20'
      default: return 'text-white/70 bg-white/5 border-white/20'
    }
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return '↗️'
      case 'down': return '↘️'
      case 'stable': return '→'
      default: return '📊'
    }
  }

  const overallPerformance = Math.round(
    mockMetrics.reduce((sum, metric) => {
      const performance = (metric.value / metric.target) * 100
      return sum + Math.min(performance, 100)
    }, 0) / mockMetrics.length
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/5 backdrop-blur-sm border border-white/20 rounded-3xl p-8 shadow-xl shadow-black/10"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-green-400/20 to-blue-400/20 rounded-2xl flex items-center justify-center">
            <span className="text-2xl">⚡</span>
          </div>
          <div>
            <h3 className="text-xl font-light text-white/95 font-serif">Performance Monitor</h3>
            <p className="text-xs text-white/60 font-light">System Health Dashboard</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {isOptimizing && (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-4 h-4 border-2 border-green-400/30 border-t-green-400 rounded-full"
            />
          )}
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-xs text-white/60 font-light">Live</span>
        </div>
      </div>

      {/* Overall Performance */}
      <div className="mb-6 p-4 bg-gradient-to-r from-green-400/10 to-blue-400/10 rounded-2xl border border-green-400/20">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-light text-white/90">Overall Performance</span>
          <span className="text-lg font-light text-white/95">{overallPerformance}%</span>
        </div>
        <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${overallPerformance}%` }}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-full bg-gradient-to-r from-green-400 to-blue-400 rounded-full"
          />
        </div>
        <div className="mt-2 text-xs text-white/70 font-light">
          {isOptimizing ? 'Optimizing system performance...' : 'All systems operating optimally'}
        </div>
      </div>

      {/* Performance Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {mockMetrics.map((metric, index) => (
          <motion.div
            key={metric.name}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className={`p-4 rounded-2xl border backdrop-blur-sm ${getStatusColor(metric.status)}`}
          >
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-light text-white/90">{metric.name}</h4>
              <div className="flex items-center gap-2">
                <span className="text-lg">{getTrendIcon(metric.trend)}</span>
                <div className={`w-2 h-2 rounded-full ${getStatusColor(metric.status).replace('text-', 'bg-').replace(' ', '')}`}></div>
              </div>
            </div>
            
            <div className="mb-3">
              <div className="text-2xl font-light text-white/95">
                {metric.value} <span className="text-sm text-white/60 font-light">{metric.unit}</span>
              </div>
              <div className="text-xs text-white/60 font-light">
                Target: {metric.target}{metric.unit}
              </div>
            </div>
            
            <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min((metric.value / metric.target) * 100, 100)}%` }}
                transition={{ duration: 0.8, delay: index * 0.1 + 0.5 }}
                className={`h-full rounded-full ${
                  metric.status === 'excellent' ? 'bg-green-400' :
                  metric.status === 'good' ? 'bg-blue-400' :
                  metric.status === 'warning' ? 'bg-yellow-400' : 'bg-red-400'
                }`}
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* System Status */}
      <div className="mt-6 p-4 bg-white/5 rounded-2xl border border-white/10">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-white/80 font-light">System Status: Operational</span>
          </div>
          <div className="text-xs text-white/60 font-light">
            Last updated: {currentTime.toLocaleTimeString()}
          </div>
        </div>
        <div className="mt-2 text-xs text-white/70 font-light">
          All performance metrics within optimal ranges. System running at {overallPerformance}% efficiency.
        </div>
      </div>
    </motion.div>
  )
}
