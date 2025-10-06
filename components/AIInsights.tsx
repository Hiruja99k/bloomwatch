'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
// Icons removed for a clean, professional look

interface Insight {
  id: string
  type: 'prediction' | 'anomaly' | 'trend' | 'recommendation'
  title: string
  description: string
  confidence: number
  impact: 'high' | 'medium' | 'low'
  timeframe: string
  actionable: boolean
}

const mockInsights: Insight[] = [
  {
    id: '1',
    type: 'prediction',
    title: 'Early Bloom Prediction',
    description: 'AI models predict 15% earlier bloom onset in Northern Hemisphere due to temperature anomalies',
    confidence: 87,
    impact: 'high',
    timeframe: 'Next 30 days',
    actionable: true
  },
  {
    id: '2',
    type: 'anomaly',
    title: 'Unusual Vegetation Pattern',
    description: 'Detected atypical NDVI fluctuations in Amazon Basin region - potential drought stress indicators',
    confidence: 92,
    impact: 'high',
    timeframe: 'Last 7 days',
    actionable: true
  },
  {
    id: '3',
    type: 'trend',
    title: 'Seasonal Acceleration',
    description: 'Vegetation cycles are accelerating by 2.3 days per decade globally',
    confidence: 78,
    impact: 'medium',
    timeframe: 'Long-term',
    actionable: false
  },
  {
    id: '4',
    type: 'recommendation',
    title: 'Monitoring Priority',
    description: 'Focus monitoring efforts on Southeast Asia region - high variability detected',
    confidence: 85,
    impact: 'medium',
    timeframe: 'Immediate',
    actionable: true
  }
]

export default function AIInsights() {
  const [selectedInsight, setSelectedInsight] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnalyzing(true)
      setTimeout(() => setIsAnalyzing(false), 2000)
    }, 30000) // Analyze every 30 seconds
    return () => clearInterval(interval)
  }, [])

  // Removed icon mapping

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'prediction': return 'text-purple-400 border-purple-400/20 bg-purple-400/5'
      case 'anomaly': return 'text-red-400 border-red-400/20 bg-red-400/5'
      case 'trend': return 'text-blue-400 border-blue-400/20 bg-blue-400/5'
      case 'recommendation': return 'text-green-400 border-green-400/20 bg-green-400/5'
      default: return 'text-white/70 border-white/20 bg-white/5'
    }
  }

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'text-red-400'
      case 'medium': return 'text-yellow-400'
      case 'low': return 'text-green-400'
      default: return 'text-white/70'
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/5 backdrop-blur-sm border border-white/20 rounded-xl p-4 shadow-lg"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div>
            <h3 className="text-lg font-semibold text-white/95">AI Insights</h3>
            <p className="text-xs text-white/60">Machine Learning Analysis</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {isAnalyzing && (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-3 h-3 border-2 border-purple-400/30 border-t-purple-400 rounded-full"
            />
          )}
          <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
          <span className="text-xs text-white/60">Live</span>
        </div>
      </div>

      {/* AI Analysis Status */}
      <div className="mb-4 p-3 bg-gradient-to-r from-purple-400/10 to-blue-400/10 rounded-lg border border-purple-400/20">
        <div className="flex items-center justify-between mb-1">
          <span className="text-sm font-medium text-white/90">Analysis Status</span>
          <span className="text-xs text-purple-400 font-medium">87% Confidence</span>
        </div>
        <div className="text-xs text-white/80">
          {isAnalyzing ? 'Analyzing patterns...' : '4 new insights generated'}
        </div>
      </div>

      {/* Insights List */}
      <div className="space-y-3">
        {mockInsights.slice(0, 3).map((insight, index) => (
          <motion.div
            key={insight.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`p-3 rounded-lg border backdrop-blur-sm cursor-pointer transition-all duration-300 ${getTypeColor(insight.type)} ${
              selectedInsight === insight.id ? 'ring-2 ring-white/30' : 'hover:scale-[1.02]'
            }`}
            onClick={() => setSelectedInsight(selectedInsight === insight.id ? null : insight.id)}
          >
            <div className="flex items-start gap-2">
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-sm font-medium text-white/90 truncate">{insight.title}</h4>
                  <div className="text-xs text-white/60">{insight.timeframe}</div>
                </div>
                <p className="text-xs text-white/70 leading-relaxed mb-2">{insight.description}</p>
                
                {selectedInsight === insight.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="pt-2 border-t border-current/20"
                  >
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <div className="text-xs text-white/60 mb-1">Confidence</div>
                        <div className="flex items-center gap-2">
                          <div className="w-12 h-1 bg-white/20 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${insight.confidence}%` }}
                              transition={{ duration: 0.8, delay: 0.2 }}
                              className="h-full bg-current rounded-full"
                            />
                          </div>
                          <span className="text-xs text-white/80">{insight.confidence}%</span>
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-white/60 mb-1">Action</div>
                        <div className={`text-xs ${insight.actionable ? 'text-green-400' : 'text-yellow-400'}`}>{insight.actionable ? 'Required' : 'Monitor'}</div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* AI Recommendations */}
      <div className="mt-4 p-3 bg-white/5 rounded-lg border border-white/10">
        <div className="text-xs text-white/80 leading-relaxed">
          <span className="font-medium">Recommendation:</span> Focus monitoring on{' '}
          <span className="text-purple-400">Amazon Basin</span> and{' '}
          <span className="text-blue-400">Southeast Asia</span> regions.
        </div>
      </div>
    </motion.div>
  )
}
