'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
// Icons removed for a clean, professional look

interface Alert {
  id: string
  region: string
  type: 'warning' | 'info' | 'success' | 'critical'
  message: string
  timestamp: string
  severity: number
}

const mockAlerts: Alert[] = [
  {
    id: '1',
    region: 'Amazon Basin',
    type: 'warning',
    message: 'Unusual vegetation stress detected in northern regions',
    timestamp: '2 hours ago',
    severity: 7
  },
  {
    id: '2',
    region: 'Sahara Desert',
    type: 'info',
    message: 'Seasonal bloom patterns showing early emergence',
    timestamp: '4 hours ago',
    severity: 3
  },
  {
    id: '3',
    region: 'Siberian Taiga',
    type: 'success',
    message: 'Peak vegetation activity recorded',
    timestamp: '6 hours ago',
    severity: 9
  },
  {
    id: '4',
    region: 'Great Plains',
    type: 'critical',
    message: 'Drought conditions affecting bloom intensity',
    timestamp: '8 hours ago',
    severity: 8
  }
]

export default function RegionalAlerts() {
  const [selectedAlert, setSelectedAlert] = useState<string | null>(null)

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'warning': return 'text-yellow-400 border-yellow-400/20 bg-yellow-400/5'
      case 'info': return 'text-blue-400 border-blue-400/20 bg-blue-400/5'
      case 'success': return 'text-green-400 border-green-400/20 bg-green-400/5'
      case 'critical': return 'text-red-400 border-red-400/20 bg-red-400/5'
      default: return 'text-white/70 border-white/20 bg-white/5'
    }
  }

  // Removed alert icon mapping

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/5 backdrop-blur-sm border border-white/20 rounded-xl p-4 shadow-lg"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white/95">Regional Alerts</h3>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
          <span className="text-xs text-white/60">Live</span>
        </div>
      </div>

      <div className="space-y-3">
        {mockAlerts.slice(0, 3).map((alert) => (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.02 }}
            className={`p-3 rounded-lg border backdrop-blur-sm cursor-pointer transition-all duration-300 ${getAlertColor(alert.type)} ${
              selectedAlert === alert.id ? 'ring-2 ring-white/30' : ''
            }`}
            onClick={() => setSelectedAlert(selectedAlert === alert.id ? null : alert.id)}
          >
            <div className="flex items-start gap-2">
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-sm font-medium text-white/90 truncate">{alert.region}</h4>
                  <div className="text-xs text-white/60">{alert.timestamp}</div>
                </div>
                <p className="text-xs text-white/70 leading-relaxed">{alert.message}</p>
                {selectedAlert === alert.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-2 pt-2 border-t border-current/20"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-white/60">Severity</span>
                      <div className="flex items-center gap-2">
                        <div className="w-12 h-1 bg-white/20 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-current rounded-full transition-all duration-500"
                            style={{ width: `${alert.severity * 10}%` }}
                          ></div>
                        </div>
                        <span className="text-white/80">{alert.severity}/10</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-4 pt-3 border-t border-white/10">
        <div className="flex items-center justify-between text-xs text-white/60">
          <span>Updated: 2 min ago</span>
          <button className="text-white/80 hover:text-white transition-colors">View all</button>
        </div>
      </div>
    </motion.div>
  )
}
