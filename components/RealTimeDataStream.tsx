'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

interface DataPoint {
  id: string
  timestamp: string
  region: string
  metric: string
  value: number
  unit: string
  status: 'normal' | 'warning' | 'critical'
}

const generateMockData = (): DataPoint[] => {
  const regions = ['Amazon Basin', 'Sahara Desert', 'Siberian Taiga', 'Great Plains', 'Southeast Asia']
  const metrics = ['NDVI', 'EVI', 'Temperature', 'Humidity', 'Precipitation']
  const units = ['', '', '°C', '%', 'mm']
  
  return Array.from({ length: 8 }, (_, i) => ({
    id: `data-${Date.now()}-${i}`,
    timestamp: new Date(Date.now() - i * 30000).toLocaleTimeString(),
    region: regions[Math.floor(Math.random() * regions.length)],
    metric: metrics[Math.floor(Math.random() * metrics.length)],
    value: Math.random() * 100,
    unit: units[Math.floor(Math.random() * units.length)],
    status: Math.random() > 0.8 ? 'warning' : Math.random() > 0.95 ? 'critical' : 'normal'
  }))
}

export default function RealTimeDataStream() {
  const [dataStream, setDataStream] = useState<DataPoint[]>(generateMockData())
  const [isStreaming, setIsStreaming] = useState(true)
  const [streamSpeed, setStreamSpeed] = useState(1000) // milliseconds

  useEffect(() => {
    if (!isStreaming) return

    const interval = setInterval(() => {
      setDataStream(prev => {
        const newData = generateMockData()
        return [...newData, ...prev.slice(0, 12)] // Keep last 20 items
      })
    }, streamSpeed)

    return () => clearInterval(interval)
  }, [isStreaming, streamSpeed])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'normal': return 'text-green-400'
      case 'warning': return 'text-yellow-400'
      case 'critical': return 'text-red-400'
      default: return 'text-white/70'
    }
  }

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'normal': return 'bg-green-400'
      case 'warning': return 'bg-yellow-400'
      case 'critical': return 'bg-red-400'
      default: return 'bg-white/60'
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/5 backdrop-blur-sm border border-white/20 rounded-xl p-4"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm font-medium text-white/90">Real-time Data Stream</h3>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsStreaming(!isStreaming)}
              className={`px-3 py-1 rounded text-xs transition-all duration-300 ${
                isStreaming 
                  ? 'bg-red-400/20 text-red-400 border border-red-400/30' 
                  : 'bg-green-400/20 text-green-400 border border-green-400/30'
              }`}
            >
              {isStreaming ? 'Pause' : 'Resume'}
            </button>
            <div className="flex items-center gap-1">
              <div className={`w-2 h-2 rounded-full ${isStreaming ? 'bg-cyan-400 animate-pulse' : 'bg-gray-400'}`}></div>
              <span className="text-xs text-white/60 font-light">{isStreaming ? 'Streaming' : 'Paused'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stream Controls */}
      <div className="mb-6 p-4 bg-white/5 rounded-2xl border border-white/10">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-light text-white/90">Stream Speed</span>
          <span className="text-xs text-white/60 font-light">{streamSpeed}ms</span>
        </div>
        <input
          type="range"
          min="500"
          max="5000"
          step="500"
          value={streamSpeed}
          onChange={(e) => setStreamSpeed(Number(e.target.value))}
          className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer slider"
        />
        <div className="flex justify-between text-xs text-white/60 font-light mt-2">
          <span>Fast</span>
          <span>Slow</span>
        </div>
      </div>

      {/* Data Stream */}
      <div className="space-y-3 max-h-[28rem] overflow-y-auto scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">
        {dataStream.map((dataPoint, index) => (
          <motion.div
            key={dataPoint.id}
            initial={{ opacity: 0, x: -20, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.95 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className={`p-3 rounded-xl border backdrop-blur-sm transition-all duration-300 ${
              dataPoint.status === 'normal' ? 'bg-white/5 border-white/10' :
              dataPoint.status === 'warning' ? 'bg-yellow-400/10 border-yellow-400/20' :
              'bg-red-400/10 border-red-400/20'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className={`w-2.5 h-2.5 rounded-full ${getStatusBg(dataPoint.status)}`}></span>
                <div>
                  <div className="text-sm text-white/90">{dataPoint.region}</div>
                  <div className="text-xs text-white/60">{dataPoint.metric}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg text-white/95">
                  {dataPoint.value.toFixed(2)} <span className="text-sm text-white/60">{dataPoint.unit}</span>
                </div>
                <div className="text-xs text-white/60">{dataPoint.timestamp}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Stream Statistics */}
      <div className="mt-6 p-4 bg-white/5 rounded-xl border border-white/10">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-lg text-white/95">{dataStream.length}</div>
            <div className="text-xs text-white/60">Data Points</div>
          </div>
          <div>
            <div className="text-lg text-white/95">
              {dataStream.filter(d => d.status === 'normal').length}
            </div>
            <div className="text-xs text-white/60">Normal</div>
          </div>
          <div>
            <div className="text-lg text-white/95">
              {dataStream.filter(d => d.status !== 'normal').length}
            </div>
            <div className="text-xs text-white/60">Alerts</div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 16px;
          width: 16px;
          border-radius: 50%;
          background: #06b6d4;
          cursor: pointer;
          border: 2px solid #ffffff;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }
        .slider::-moz-range-thumb {
          height: 16px;
          width: 16px;
          border-radius: 50%;
          background: #06b6d4;
          cursor: pointer;
          border: 2px solid #ffffff;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }
      `}</style>
    </motion.div>
  )
}
