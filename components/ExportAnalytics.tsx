'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

interface ExportOption {
  id: string
  name: string
  format: string
  description: string
  size: string
  lastGenerated: string
}

const exportOptions: ExportOption[] = [
  {
    id: '1',
    name: 'Vegetation Report',
    format: 'PDF',
    description: 'Comprehensive vegetation analysis with charts and insights',
    size: '2.3 MB',
    lastGenerated: '2 hours ago'
  },
  {
    id: '2',
    name: 'Raw Data Export',
    format: 'CSV',
    description: 'Complete dataset with all metrics and timestamps',
    size: '15.7 MB',
    lastGenerated: '1 day ago'
  },
  {
    id: '3',
    name: 'Interactive Dashboard',
    format: 'HTML',
    description: 'Self-contained dashboard for offline viewing',
    size: '8.1 MB',
    lastGenerated: '3 hours ago'
  },
  {
    id: '4',
    name: 'API Documentation',
    format: 'JSON',
    description: 'API endpoints and data structure documentation',
    size: '1.2 MB',
    lastGenerated: '1 week ago'
  }
]

export default function ExportAnalytics() {
  const [isExporting, setIsExporting] = useState(false)
  const [selectedFormat, setSelectedFormat] = useState<string>('PDF')
  const [exportProgress, setExportProgress] = useState(0)

  const handleExport = (format: string) => {
    setIsExporting(true)
    setSelectedFormat(format)
    setExportProgress(0)

    // Simulate export progress
    const interval = setInterval(() => {
      setExportProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsExporting(false)
          return 100
        }
        return prev + 10
      })
    }, 200)
  }

  const getFormatIcon = (format: string) => {
    switch (format) {
      case 'PDF': return '📄'
      case 'CSV': return '📊'
      case 'HTML': return '🌐'
      case 'JSON': return '🔧'
      default: return '📁'
    }
  }

  const getFormatColor = (format: string) => {
    switch (format) {
      case 'PDF': return 'text-red-400 border-red-400/20 bg-red-400/5'
      case 'CSV': return 'text-green-400 border-green-400/20 bg-green-400/5'
      case 'HTML': return 'text-blue-400 border-blue-400/20 bg-blue-400/5'
      case 'JSON': return 'text-yellow-400 border-yellow-400/20 bg-yellow-400/5'
      default: return 'text-white/70 border-white/20 bg-white/5'
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/5 backdrop-blur-sm border border-white/20 rounded-3xl p-8 shadow-xl shadow-black/10"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-2xl flex items-center justify-center">
            <span className="text-2xl">📤</span>
          </div>
          <div>
            <h3 className="text-xl font-light text-white/95 font-serif">Export & Analytics</h3>
            <p className="text-xs text-white/60 font-light">Data Export & Report Generation</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
          <span className="text-xs text-white/60 font-light">Ready</span>
        </div>
      </div>

      {/* Export Progress */}
      {isExporting && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mb-6 p-4 bg-gradient-to-r from-blue-400/10 to-purple-400/10 rounded-2xl border border-blue-400/20"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-light text-white/90">Exporting {selectedFormat} Report</span>
            <span className="text-sm font-light text-white/90">{exportProgress}%</span>
          </div>
          <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
            <motion.div
              animate={{ width: `${exportProgress}%` }}
              className="h-full bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"
            />
          </div>
          <div className="mt-2 text-xs text-white/70 font-light">
            {exportProgress < 100 ? 'Generating report...' : 'Export complete!'}
          </div>
        </motion.div>
      )}

      {/* Export Options */}
      <div className="space-y-4">
        {exportOptions.map((option, index) => (
          <motion.div
            key={option.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`p-4 rounded-2xl border backdrop-blur-sm cursor-pointer transition-all duration-300 ${getFormatColor(option.format)} hover:scale-102`}
            onClick={() => handleExport(option.format)}
          >
            <div className="flex items-start gap-3">
              <span className="text-2xl">{getFormatIcon(option.format)}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-light text-white/90">{option.name}</h4>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-white/60 font-light">{option.size}</span>
                    <button className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-light text-white/80 transition-all duration-300">
                      Export
                    </button>
                  </div>
                </div>
                <p className="text-xs text-white/70 font-light leading-relaxed mb-2">{option.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-white/60 font-light">Last generated: {option.lastGenerated}</span>
                  <div className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 bg-current rounded-full"></div>
                    <span className="text-xs text-white/60 font-light">Available</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Analytics Summary */}
      <div className="mt-6 p-4 bg-white/5 rounded-2xl border border-white/10">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-lg font-light text-white/95">24</div>
            <div className="text-xs text-white/60 font-light">Reports Generated</div>
          </div>
          <div>
            <div className="text-lg font-light text-white/95">127.3 MB</div>
            <div className="text-xs text-white/60 font-light">Total Data Exported</div>
          </div>
          <div>
            <div className="text-lg font-light text-white/95">98%</div>
            <div className="text-xs text-white/60 font-light">Export Success Rate</div>
          </div>
        </div>
      </div>

      {/* Advanced Analytics */}
      <div className="mt-6 p-4 bg-gradient-to-r from-purple-400/10 to-blue-400/10 rounded-2xl border border-purple-400/20">
        <div className="text-sm text-white/80 font-light leading-relaxed">
          <span className="font-light">Advanced Analytics:</span> Generate custom reports with AI-powered insights, 
          predictive modeling, and comparative analysis. Export data in multiple formats for integration with 
          external systems and research applications.
        </div>
      </div>
    </motion.div>
  )
}
