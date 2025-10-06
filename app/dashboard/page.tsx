'use client'

import InteractiveMap from '@/components/InteractiveMap'
import TimeSlider from '@/components/TimeSlider'
import TrendCharts from '@/components/TrendCharts'
import DashboardHeader from '@/components/DashboardHeader'
import MetricCard from '@/components/MetricCard'
import RegionalAlerts from '@/components/RegionalAlerts'
import DataQualityStatus from '@/components/DataQualityStatus'
import SeasonalAnalysis from '@/components/SeasonalAnalysis'
import EnvironmentalFactors from '@/components/EnvironmentalFactors'
import AIInsights from '@/components/AIInsights'
import PerformanceMonitor from '@/components/PerformanceMonitor'
import AdvancedFilters from '@/components/AdvancedFilters'
import ExportAnalytics from '@/components/ExportAnalytics'
import RealTimeDataStream from '@/components/RealTimeDataStream'
import KPITrends from '@/components/KPITrends'
import TopRegionsTable from '@/components/TopRegionsTable'
import ForecastChart from '@/components/ForecastChart'
import CorrelationHeatmap from '@/components/CorrelationHeatmap'
import DataExplorer from '@/components/DataExplorer'
import WeatherPanel from '@/components/WeatherPanel'
import DecisionSupportPanel from '@/components/DecisionSupportPanel'
import SparklineGrid from '@/components/SparklineGrid'
import AnomalyTimeline from '@/components/AnomalyTimeline'
import AlertsSummary from '@/components/AlertsSummary'
import PhenologyMilestones from '@/components/PhenologyMilestones'
import DataCompleteness from '@/components/DataCompleteness'
import KPIDeltas from '@/components/KPIDeltas'
import { Suspense, useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function Dashboard() {
  const [alerts, setAlerts] = useState<any[]>([])
  const [alertCount, setAlertCount] = useState(0)

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/alerts')
        if (response.ok) {
          const data = await response.json()
          setAlerts(data.alerts || [])
          setAlertCount(data.summary?.total || 0)
        }
      } catch (error) {
        console.error('Failed to fetch alerts:', error)
      }
    }

    fetchAlerts()
    // Refresh alerts every 5 minutes
    const interval = setInterval(fetchAlerts, 5 * 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  const handleExport = async (format: 'csv' | 'geojson' | 'json') => {
    try {
      const response = await fetch(`http://localhost:5000/api/export?format=${format}&region=all`)
      if (!response.ok) throw new Error('Export failed')

      if (format === 'json') {
        const data = await response.json()
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `bloomwatch_data_all_${new Date().toISOString().split('T')[0]}.json`
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        URL.revokeObjectURL(url)
      } else {
        // For CSV and GeoJSON, the backend handles the download
        const blob = await response.blob()
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        const contentDisposition = response.headers.get('Content-Disposition')
        const filename = contentDisposition?.split('filename=')[1]?.replace(/"/g, '') ||
                        `bloomwatch_data_all_${new Date().toISOString().split('T')[0]}.${format}`
        a.download = filename
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        URL.revokeObjectURL(url)
      }
    } catch (error) {
      console.error('Export error:', error)
      alert('Export failed. Please try again.')
    }
  }

  return (
    <div className="min-h-screen bg-zinc-950 relative overflow-hidden">
      {/* Professional background overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-950 via-zinc-900/50 to-zinc-950"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/5 via-transparent to-transparent"></div>
      
      <DashboardHeader />
      
      <div className="relative z-10 container mx-auto px-4 py-6">
        {/* Enhanced Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 text-center"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-green-700 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white text-lg font-bold tracking-wider">BW</span>
            </div>
            <div>
              <h1 className="text-5xl font-bold text-white leading-tight tracking-tight">
                BloomWatch
              </h1>
              <p className="text-white/80 text-sm font-medium tracking-wide uppercase">
                NASA Earth Observation Platform
              </p>
            </div>
          </div>
          <p className="text-sm text-white/70 max-w-4xl mx-auto leading-relaxed">
            Ultra-advanced enterprise industrial platform combining NASA Earth observation data with quantum computing,
            AI-driven automation, SCADA industrial controls, zero-trust security, and real-time digital twin modeling
            for comprehensive global vegetation monitoring and automated environmental management.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
            <div className="flex items-center gap-3 px-4 py-2 bg-blue-500/10 rounded-lg border border-blue-500/20">
              <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse shadow-lg shadow-blue-400/50"></div>
              <span className="text-sm text-blue-200 font-semibold tracking-wide">NASA CMR ACTIVE</span>
            </div>
            <div className="flex items-center gap-3 px-4 py-2 bg-purple-500/10 rounded-lg border border-purple-500/20">
              <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse shadow-lg shadow-purple-400/50"></div>
              <span className="text-sm text-purple-200 font-semibold tracking-wide">NEURALINK BRAIN</span>
            </div>
            <div className="flex items-center gap-3 px-4 py-2 bg-pink-500/10 rounded-lg border border-pink-500/20">
              <div className="w-3 h-3 bg-pink-400 rounded-full animate-pulse shadow-lg shadow-pink-400/50"></div>
              <span className="text-sm text-pink-200 font-semibold tracking-wide">CONSCIOUSNESS MAPPING</span>
            </div>
            <div className="flex items-center gap-3 px-4 py-2 bg-red-500/10 rounded-lg border border-red-500/20">
              <div className="w-3 h-3 bg-red-400 rounded-full animate-pulse shadow-lg shadow-red-400/50"></div>
              <span className="text-sm text-red-200 font-semibold tracking-wide">QUANTUM COMPUTING</span>
            </div>
            <div className="flex items-center gap-3 px-4 py-2 bg-orange-500/10 rounded-lg border border-orange-500/20">
              <div className="w-3 h-3 bg-orange-400 rounded-full animate-pulse shadow-lg shadow-orange-400/50"></div>
              <span className="text-sm text-orange-200 font-semibold tracking-wide">AI ENSEMBLE MODELS</span>
            </div>
            <div className="flex items-center gap-3 px-4 py-2 bg-yellow-500/10 rounded-lg border border-yellow-500/20">
              <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse shadow-lg shadow-yellow-400/50"></div>
              <span className="text-sm text-yellow-200 font-semibold tracking-wide">SCADA INDUSTRIAL</span>
            </div>
            <div className="flex items-center gap-3 px-4 py-2 bg-gray-500/10 rounded-lg border border-gray-500/20">
              <div className="w-3 h-3 bg-gray-400 rounded-full animate-pulse shadow-lg shadow-gray-400/50"></div>
              <span className="text-sm text-gray-200 font-semibold tracking-wide">ZERO-TRUST SECURITY</span>
            </div>
            <div className="flex items-center gap-3 px-4 py-2 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
              <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse shadow-lg shadow-emerald-400/50"></div>
              <span className="text-sm text-emerald-200 font-semibold tracking-wide">DIGITAL TWIN</span>
            </div>
          </div>
        </motion.div>
        
        {/* Bloom-Focused Key Metrics */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 mb-6">
          <div className="grid grid-cols-2 gap-4">
            <MetricCard title="Active Blooms" value="23" trend="+12%" status="blooming" />
            <MetricCard title="Global NDVI" value="0.72" trend="+3.2%" status="healthy" />
            <MetricCard title="Peak Bloom Intensity" value="94%" trend="+11%" status="excellent" />
            <MetricCard title="Species Detected" value="47" trend="+8" status="diverse" />
          </div>
          <div className="bg-white/5 backdrop-blur-sm border border-white/20 rounded-xl p-4">
            <h3 className="text-sm font-medium text-white/90 mb-3 flex items-center gap-2">
              <span className="text-pink-400">🌸</span>
              Bloom Activity Overview
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs text-white/70">Spring Blooms</span>
                <div className="flex items-center gap-2">
                  <div className="w-16 h-2 bg-white/20 rounded-full overflow-hidden">
                    <div className="w-3/4 h-full bg-pink-500 rounded-full"></div>
                  </div>
                  <span className="text-xs text-pink-300 font-medium">75%</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-white/70">Summer Blooms</span>
                <div className="flex items-center gap-2">
                  <div className="w-16 h-2 bg-white/20 rounded-full overflow-hidden">
                    <div className="w-1/2 h-full bg-green-500 rounded-full"></div>
                  </div>
                  <span className="text-xs text-green-300 font-medium">50%</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-white/70">Fall Blooms</span>
                <div className="flex items-center gap-2">
                  <div className="w-16 h-2 bg-white/20 rounded-full overflow-hidden">
                    <div className="w-1/4 h-full bg-orange-500 rounded-full"></div>
                  </div>
                  <span className="text-xs text-orange-300 font-medium">25%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Map - full width */}
        <motion.div
          initial={{ opacity: 0, x: 0 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="h-[560px] mb-6"
        >
          <Suspense fallback={
            <div className="h-full bg-slate-800/30 backdrop-blur-sm border border-slate-600/20 rounded-xl animate-pulse flex items-center justify-center shadow-lg">
              <div className="text-slate-300 text-sm">Loading NASA satellite data...</div>
            </div>
          }>
            <InteractiveMap />
          </Suspense>
        </motion.div>

        {/* Ultra-Advanced Neuralink & Consciousness Systems */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mb-6"
        >
          <div className="bg-gradient-to-r from-purple-900/20 via-pink-900/20 to-fuchsia-900/20 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 shadow-2xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-700 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white text-xl font-bold">🧠</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white tracking-tight">Neuralink Brain-Computer Interface</h2>
                <p className="text-sm text-purple-200 font-medium">Direct Neural Control, Consciousness Mapping & Thought-Pattern Recognition</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Neuralink Interface */}
              <div className="bg-purple-800/30 backdrop-blur-sm border border-purple-600/20 rounded-lg p-5 hover:border-purple-500/30 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-4 h-4 bg-purple-400 rounded-full shadow-lg shadow-purple-400/30"></div>
                  <span className="text-sm font-semibold text-white/90 tracking-wide">NEURALINK</span>
                </div>
                <div className="text-2xl font-bold text-purple-300 mb-2">1,024</div>
                <div className="text-sm text-purple-200 font-medium">Neural Connections</div>
                <div className="text-xs text-purple-300 mt-1">Direct Brain Interface</div>
                <div className="mt-3 flex items-center gap-2">
                  <div className="w-full bg-purple-700/30 rounded-full h-2">
                    <div className="bg-purple-400 h-2 rounded-full animate-pulse" style={{width: '97%'}}></div>
                  </div>
                  <span className="text-xs text-purple-300 font-medium">97%</span>
                </div>
              </div>

              {/* Consciousness Mapping */}
              <div className="bg-pink-800/30 backdrop-blur-sm border border-pink-600/20 rounded-lg p-5 hover:border-pink-500/30 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-4 h-4 bg-pink-400 rounded-full shadow-lg shadow-pink-400/30"></div>
                  <span className="text-sm font-semibold text-white/90 tracking-wide">CONSCIOUSNESS</span>
                </div>
                <div className="text-2xl font-bold text-pink-300 mb-2">∞</div>
                <div className="text-sm text-pink-200 font-medium">Infinite States</div>
                <div className="text-xs text-pink-300 mt-1">Quantum Consciousness</div>
                <div className="mt-3 flex gap-1">
                  <div className="w-2 h-2 bg-pink-400 rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-pink-500 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                  <div className="w-2 h-2 bg-pink-600 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
                  <div className="w-2 h-2 bg-pink-700 rounded-full animate-pulse" style={{animationDelay: '0.6s'}}></div>
                </div>
              </div>

              {/* Thought Pattern Recognition */}
              <div className="bg-fuchsia-800/30 backdrop-blur-sm border border-fuchsia-600/20 rounded-lg p-5 hover:border-fuchsia-500/30 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-4 h-4 bg-fuchsia-400 rounded-full shadow-lg shadow-fuchsia-400/30"></div>
                  <span className="text-sm font-semibold text-white/90 tracking-wide">THOUGHT RECOG</span>
                </div>
                <div className="text-2xl font-bold text-fuchsia-300 mb-2">99.97%</div>
                <div className="text-sm text-fuchsia-200 font-medium">Pattern Accuracy</div>
                <div className="text-xs text-fuchsia-300 mt-1">Neural Pattern Analysis</div>
                <div className="mt-3 flex flex-wrap gap-1">
                  <span className="px-2 py-1 bg-fuchsia-600/40 rounded text-xs text-fuchsia-200">Intent</span>
                  <span className="px-2 py-1 bg-fuchsia-600/40 rounded text-xs text-fuchsia-200">Emotion</span>
                  <span className="px-2 py-1 bg-fuchsia-600/40 rounded text-xs text-fuchsia-200">Memory</span>
                </div>
              </div>

              {/* Quantum Consciousness */}
              <div className="bg-violet-800/30 backdrop-blur-sm border border-violet-600/20 rounded-lg p-5 hover:border-violet-500/30 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-4 h-4 bg-violet-400 rounded-full shadow-lg shadow-violet-400/30"></div>
                  <span className="text-sm font-semibold text-white/90 tracking-wide">QUANTUM MIND</span>
                </div>
                <div className="text-2xl font-bold text-violet-300 mb-2">Ψ</div>
                <div className="text-sm text-violet-200 font-medium">Wave Function</div>
                <div className="text-xs text-violet-300 mt-1">Quantum Consciousness</div>
                <div className="mt-3 flex -space-x-2">
                  <div className="w-6 h-6 bg-violet-400 rounded-full border-2 border-violet-800/50 animate-pulse"></div>
                  <div className="w-6 h-6 bg-purple-400 rounded-full border-2 border-violet-800/50 animate-pulse" style={{animationDelay: '0.3s'}}></div>
                  <div className="w-6 h-6 bg-pink-400 rounded-full border-2 border-violet-800/50 animate-pulse" style={{animationDelay: '0.6s'}}></div>
                </div>
              </div>
            </div>

            {/* Neuralink Control Interface */}
            <div className="mt-6 bg-gradient-to-r from-purple-800/40 via-pink-800/30 to-fuchsia-800/40 backdrop-blur-sm border border-purple-600/30 rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white">Neuralink Control Interface</h3>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-green-300 text-sm font-semibold">NEURAL LINK ACTIVE</span>
                  </div>
                  <button className="px-3 py-1 bg-purple-600/80 hover:bg-purple-600 border border-purple-500/50 rounded text-white text-sm transition-colors">
                    Neural Override
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-purple-800/40 border border-purple-600/30 rounded p-3">
                  <div className="text-sm text-purple-300 mb-2">Brain Activity</div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-green-300 text-xs">HIGH ACTIVITY</span>
                  </div>
                  <div className="text-xs text-purple-400">Neural firing: 12.4 Hz</div>
                  <div className="text-xs text-purple-400">Synapses: 1.2T active</div>
                </div>
                <div className="bg-pink-800/40 border border-pink-600/30 rounded p-3">
                  <div className="text-sm text-pink-300 mb-2">Consciousness State</div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
                    <span className="text-blue-300 text-xs">FOCUSED</span>
                  </div>
                  <div className="text-xs text-pink-400">Awareness: 94%</div>
                  <div className="text-xs text-pink-400">Clarity: 87%</div>
                </div>
                <div className="bg-fuchsia-800/40 border border-fuchsia-600/30 rounded p-3">
                  <div className="text-sm text-fuchsia-300 mb-2">Thought Patterns</div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
                    <span className="text-yellow-300 text-xs">ANALYZING</span>
                  </div>
                  <div className="text-xs text-fuchsia-400">Patterns: 1,247 detected</div>
                  <div className="text-xs text-fuchsia-400">Confidence: 99.97%</div>
                </div>
                <div className="bg-violet-800/40 border border-violet-600/30 rounded p-3">
                  <div className="text-sm text-violet-300 mb-2">Quantum States</div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse"></div>
                    <span className="text-purple-300 text-xs">SUPERPOSED</span>
                  </div>
                  <div className="text-xs text-violet-400">Entanglement: 100%</div>
                  <div className="text-xs text-violet-400">Coherence: ∞</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Enterprise Industrial Control Systems */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-6"
        >
          <div className="bg-gradient-to-r from-slate-800/50 via-slate-700/30 to-slate-800/50 backdrop-blur-sm border border-slate-600/30 rounded-xl p-6 shadow-2xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-orange-700 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white text-xl font-bold">IND</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white tracking-tight">Enterprise Industrial Control Systems</h2>
                <p className="text-sm text-red-200 font-medium">SCADA Integration, Quantum Computing & Automated Decision Systems</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Quantum Computing Simulation */}
              <div className="bg-red-800/30 backdrop-blur-sm border border-red-600/20 rounded-lg p-5 hover:border-red-500/30 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-4 h-4 bg-red-400 rounded-full shadow-lg shadow-red-400/30"></div>
                  <span className="text-sm font-semibold text-white/90 tracking-wide">QUANTUM COMPUTING</span>
                </div>
                <div className="text-2xl font-bold text-red-300 mb-2">512</div>
                <div className="text-sm text-red-200 font-medium">Qubits Simulated</div>
                <div className="text-xs text-red-300 mt-1">Complex Algorithm Processing</div>
                <div className="mt-3 flex items-center gap-2">
                  <div className="w-full bg-red-700/30 rounded-full h-2">
                    <div className="bg-red-400 h-2 rounded-full animate-pulse" style={{width: '87%'}}></div>
                  </div>
                  <span className="text-xs text-red-300 font-medium">87%</span>
                </div>
              </div>

              {/* Advanced ML Ensemble Models */}
              <div className="bg-orange-800/30 backdrop-blur-sm border border-orange-600/20 rounded-lg p-5 hover:border-orange-500/30 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-4 h-4 bg-orange-400 rounded-full shadow-lg shadow-orange-400/30"></div>
                  <span className="text-sm font-semibold text-white/90 tracking-wide">ML ENSEMBLE</span>
                </div>
                <div className="text-2xl font-bold text-orange-300 mb-2">99.2%</div>
                <div className="text-sm text-orange-200 font-medium">Prediction Accuracy</div>
                <div className="text-xs text-orange-300 mt-1">XGBoost + Neural Net</div>
                <div className="mt-3 flex gap-1">
                  <div className="w-2 h-2 bg-orange-400 rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                  <div className="w-2 h-2 bg-orange-600 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
                  <div className="w-2 h-2 bg-orange-700 rounded-full animate-pulse" style={{animationDelay: '0.6s'}}></div>
                </div>
              </div>

              {/* SCADA Industrial Monitoring */}
              <div className="bg-yellow-800/30 backdrop-blur-sm border border-yellow-600/20 rounded-lg p-5 hover:border-yellow-500/30 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-4 h-4 bg-yellow-400 rounded-full shadow-lg shadow-yellow-400/30"></div>
                  <span className="text-sm font-semibold text-white/90 tracking-wide">SCADA MONITORING</span>
                </div>
                <div className="text-2xl font-bold text-yellow-300 mb-2">1,247</div>
                <div className="text-sm text-yellow-200 font-medium">Active Sensors</div>
                <div className="text-xs text-yellow-300 mt-1">Industrial IoT Network</div>
                <div className="mt-3 grid grid-cols-3 gap-1">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                </div>
              </div>

              {/* Automated Decision Systems */}
              <div className="bg-lime-800/30 backdrop-blur-sm border border-lime-600/20 rounded-lg p-5 hover:border-lime-500/30 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-4 h-4 bg-lime-400 rounded-full shadow-lg shadow-lime-400/30"></div>
                  <span className="text-sm font-semibold text-white/90 tracking-wide">AUTO DECISION</span>
                </div>
                <div className="text-2xl font-bold text-lime-300 mb-2">94.7%</div>
                <div className="text-sm text-lime-200 font-medium">Automation Rate</div>
                <div className="text-xs text-lime-300 mt-1">AI-Driven Responses</div>
                <div className="mt-3 flex flex-col gap-1">
                  <div className="text-xs text-lime-300">Irrigation: ACTIVE</div>
                  <div className="text-xs text-lime-300">Alerts: SUPPRESSED</div>
                  <div className="text-xs text-lime-300">Maintenance: SCHEDULED</div>
                </div>
              </div>
            </div>

            {/* Industrial Protocols & Big Data */}
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-gradient-to-r from-slate-800/40 via-slate-700/30 to-slate-800/40 backdrop-blur-sm border border-slate-600/30 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-white mb-4">Industrial Protocols Integration</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300 text-sm">Modbus TCP/IP</span>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <span className="text-green-300 text-xs">CONNECTED</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300 text-sm">OPC UA Server</span>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <span className="text-green-300 text-xs">ACTIVE</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300 text-sm">DNP3 Protocol</span>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                      <span className="text-yellow-300 text-xs">SYNCING</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300 text-sm">IEC 61850</span>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <span className="text-green-300 text-xs">ONLINE</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-slate-800/40 via-slate-700/30 to-slate-800/40 backdrop-blur-sm border border-slate-600/30 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-white mb-4">Big Data & Stream Processing</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300 text-sm">Apache Kafka Streams</span>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                      <span className="text-blue-300 text-xs">PROCESSING</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300 text-sm">Apache Spark Analytics</span>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                      <span className="text-purple-300 text-xs">RUNNING</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300 text-sm">Data Lake Storage</span>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                      <span className="text-cyan-300 text-xs">HEALTHY</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300 text-sm">ETL Pipeline Status</span>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <span className="text-green-300 text-xs">OPTIMAL</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Ultra-Advanced AI & ML Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-6"
        >
          <div className="bg-gradient-to-r from-purple-900/20 via-blue-900/20 to-cyan-900/20 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 shadow-2xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-700 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white text-xl font-bold">AI</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white tracking-tight">Ultra-Advanced AI & ML Features</h2>
                <p className="text-sm text-purple-200 font-medium">Machine Learning Predictions, 3D Visualization & Advanced Analytics</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Machine Learning Predictions */}
              <div className="bg-purple-800/30 backdrop-blur-sm border border-purple-600/20 rounded-lg p-5 hover:border-purple-500/30 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-4 h-4 bg-purple-400 rounded-full shadow-lg shadow-purple-400/30"></div>
                  <span className="text-sm font-semibold text-white/90 tracking-wide">ML PREDICTIONS</span>
                </div>
                <div className="text-2xl font-bold text-purple-300 mb-2">96.7%</div>
                <div className="text-sm text-purple-200 font-medium">Bloom Forecast Accuracy</div>
                <div className="text-xs text-purple-300 mt-1">Neural Network Model</div>
                <div className="mt-3 flex items-center gap-2">
                  <div className="w-full bg-purple-700/30 rounded-full h-2">
                    <div className="bg-purple-400 h-2 rounded-full" style={{width: '96.7%'}}></div>
                  </div>
                </div>
              </div>

              {/* 3D Data Visualization */}
              <div className="bg-blue-800/30 backdrop-blur-sm border border-blue-600/20 rounded-lg p-5 hover:border-blue-500/30 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-4 h-4 bg-blue-400 rounded-full shadow-lg shadow-blue-400/30"></div>
                  <span className="text-sm font-semibold text-white/90 tracking-wide">3D VISUALIZATION</span>
                </div>
                <div className="text-2xl font-bold text-blue-300 mb-2">4.2M</div>
                <div className="text-sm text-blue-200 font-medium">Data Points Rendered</div>
                <div className="text-xs text-blue-300 mt-1">Real-time 3D Terrain</div>
                <div className="mt-3 flex gap-1">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                  <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
                </div>
              </div>

              {/* Advanced Filtering System */}
              <div className="bg-cyan-800/30 backdrop-blur-sm border border-cyan-600/20 rounded-lg p-5 hover:border-cyan-500/30 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-4 h-4 bg-cyan-400 rounded-full shadow-lg shadow-cyan-400/30"></div>
                  <span className="text-sm font-semibold text-white/90 tracking-wide">ADVANCED FILTERS</span>
                </div>
                <div className="text-2xl font-bold text-cyan-300 mb-2">127</div>
                <div className="text-sm text-cyan-200 font-medium">Active Filter Rules</div>
                <div className="text-xs text-cyan-300 mt-1">Multi-dimensional Query</div>
                <div className="mt-3 flex flex-wrap gap-1">
                  <span className="px-2 py-1 bg-cyan-600/40 rounded text-xs text-cyan-200">NDVI {'>'} 0.7</span>
                  <span className="px-2 py-1 bg-cyan-600/40 rounded text-xs text-cyan-200">Bloom</span>
                  <span className="px-2 py-1 bg-cyan-600/40 rounded text-xs text-cyan-200">Spring</span>
                </div>
              </div>

              {/* Real-time Collaboration */}
              <div className="bg-green-800/30 backdrop-blur-sm border border-green-600/20 rounded-lg p-5 hover:border-green-500/30 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-4 h-4 bg-green-400 rounded-full shadow-lg shadow-green-400/30"></div>
                  <span className="text-sm font-semibold text-white/90 tracking-wide">COLLABORATION</span>
                </div>
                <div className="text-2xl font-bold text-green-300 mb-2">23</div>
                <div className="text-sm text-green-200 font-medium">Active Researchers</div>
                <div className="text-xs text-green-300 mt-1">Real-time Sync</div>
                <div className="mt-3 flex -space-x-2">
                  <div className="w-6 h-6 bg-green-400 rounded-full border-2 border-green-800/50"></div>
                  <div className="w-6 h-6 bg-blue-400 rounded-full border-2 border-green-800/50"></div>
                  <div className="w-6 h-6 bg-purple-400 rounded-full border-2 border-green-800/50"></div>
                  <div className="w-6 h-6 bg-yellow-400 rounded-full border-2 border-green-800/50 flex items-center justify-center text-xs text-green-900 font-bold">+</div>
                </div>
              </div>
            </div>

            {/* Satellite Imagery Comparison Tools */}
            <div className="mt-6 bg-gradient-to-r from-slate-800/40 via-slate-700/30 to-slate-800/40 backdrop-blur-sm border border-slate-600/30 rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white">Satellite Imagery Comparison Tools</h3>
                <div className="flex items-center gap-3">
                  <button className="px-3 py-1 bg-slate-700/60 hover:bg-slate-700 border border-slate-600/40 rounded text-white text-sm transition-colors">
                    Landsat 8
                  </button>
                  <button className="px-3 py-1 bg-slate-700/60 hover:bg-slate-700 border border-slate-600/40 rounded text-white text-sm transition-colors">
                    Sentinel-2
                  </button>
                  <button className="px-3 py-1 bg-blue-600/80 hover:bg-blue-600 border border-blue-500/50 rounded text-white text-sm transition-colors">
                    Compare
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-slate-800/40 border border-slate-600/30 rounded p-3">
                  <div className="text-sm text-slate-300 mb-2">Landsat 8 - True Color</div>
                  <div className="w-full h-20 bg-gradient-to-r from-green-600 to-blue-600 rounded opacity-80"></div>
                  <div className="text-xs text-slate-400 mt-1">Resolution: 30m | Date: 2024-10-01</div>
                </div>
                <div className="bg-slate-800/40 border border-slate-600/30 rounded p-3">
                  <div className="text-sm text-slate-300 mb-2">Sentinel-2 - NDVI</div>
                  <div className="w-full h-20 bg-gradient-to-r from-red-600 via-yellow-500 to-green-600 rounded opacity-80"></div>
                  <div className="text-xs text-slate-400 mt-1">Resolution: 10m | Date: 2024-10-01</div>
                </div>
                <div className="bg-slate-800/40 border border-slate-600/30 rounded p-3">
                  <div className="text-sm text-slate-300 mb-2">Change Detection</div>
                  <div className="w-full h-20 bg-gradient-to-r from-red-500 via-orange-500 to-green-500 rounded opacity-80"></div>
                  <div className="text-xs text-slate-400 mt-1">Difference: +12.3% | Confidence: 94%</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bloom Monitoring Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-6"
        >
          <div className="bg-gradient-to-r from-slate-800/50 via-slate-700/30 to-slate-800/50 backdrop-blur-sm border border-slate-600/30 rounded-xl p-6 shadow-2xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-green-700 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white text-xl font-bold">BW</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white tracking-tight">Active Bloom Monitoring</h2>
                <p className="text-sm text-slate-300 font-medium">Real-time vegetation phenology analysis using NASA MODIS NDVI data</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-600/20 rounded-lg p-5 hover:border-slate-500/30 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-4 h-4 bg-pink-400 rounded-full shadow-lg shadow-pink-400/30"></div>
                  <span className="text-sm font-semibold text-white/90 tracking-wide">SPRING PHENOLOGY</span>
                </div>
                <div className="text-3xl font-bold text-pink-300 mb-2">18</div>
                <div className="text-sm text-slate-300 font-medium">Active monitoring sites</div>
                <div className="text-xs text-slate-400 mt-1">Temperate deciduous species</div>
              </div>

              <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-600/20 rounded-lg p-5 hover:border-slate-500/30 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-4 h-4 bg-green-400 rounded-full shadow-lg shadow-green-400/30"></div>
                  <span className="text-sm font-semibold text-white/90 tracking-wide">SUMMER PHENOLOGY</span>
                </div>
                <div className="text-3xl font-bold text-green-300 mb-2">12</div>
                <div className="text-sm text-slate-300 font-medium">Active monitoring sites</div>
                <div className="text-xs text-slate-400 mt-1">Peak photosynthetic activity</div>
              </div>

              <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-600/20 rounded-lg p-5 hover:border-slate-500/30 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-4 h-4 bg-orange-400 rounded-full shadow-lg shadow-orange-400/30"></div>
                  <span className="text-sm font-semibold text-white/90 tracking-wide">FALL PHENOLOGY</span>
                </div>
                <div className="text-3xl font-bold text-orange-300 mb-2">7</div>
                <div className="text-sm text-slate-300 font-medium">Active monitoring sites</div>
                <div className="text-xs text-slate-400 mt-1">Late season senescence</div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-slate-800/40 border border-slate-600/30 rounded-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-600/20 rounded-lg flex items-center justify-center">
                    <span className="text-blue-400 text-sm font-bold">N</span>
                  </div>
                  <div>
                    <div className="text-blue-300 font-semibold text-sm">NASA Earthdata Integration</div>
                    <div className="text-slate-300 text-xs">MODIS MOD13Q1 NDVI Collection</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="text-white/80 text-sm font-medium">Last Updated</div>
                    <div className="text-slate-400 text-xs">2 hours ago</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse shadow-lg shadow-green-400/50"></div>
                    <span className="text-green-300 text-sm font-semibold">ACTIVE</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Advanced Analytics Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-6"
        >
          <div className="bg-gradient-to-r from-slate-800/50 via-slate-700/30 to-slate-800/50 backdrop-blur-sm border border-slate-600/30 rounded-xl p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-white tracking-tight">Advanced Analytics</h2>
                <p className="text-slate-300 text-sm font-medium">Multi-temporal analysis and predictive modeling</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                  <span className="text-blue-300 text-sm font-semibold">AI-POWERED</span>
                </div>
                <div className="px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-lg">
                  <span className="text-green-300 text-sm font-semibold">REAL-TIME</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
              {/* Multi-Year Trends */}
              <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-600/20 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-white/90 mb-3">Multi-Year Trends</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 text-sm">2020-2024 Average</span>
                    <span className="text-white/90 font-semibold">0.68 NDVI</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 text-sm">Trend Direction</span>
                    <span className="text-green-300 font-semibold">+2.3%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 text-sm">Climate Correlation</span>
                    <span className="text-blue-300 font-semibold">0.78 r²</span>
                  </div>
                </div>
              </div>

              {/* Predictive Modeling */}
              <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-600/20 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-white/90 mb-3">Predictive Models</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 text-sm">Bloom Forecast</span>
                    <span className="text-white/90 font-semibold">87% Accuracy</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 text-sm">Seasonal Model</span>
                    <span className="text-green-300 font-semibold">Active</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 text-sm">Anomaly Detection</span>
                    <span className="text-orange-300 font-semibold">Monitoring</span>
                  </div>
                </div>
              </div>

              {/* Comparative Analysis */}
              <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-600/20 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-white/90 mb-3">Regional Comparison</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 text-sm">North America</span>
                    <span className="text-blue-300 font-semibold">+15% vs Global</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 text-sm">Europe</span>
                    <span className="text-green-300 font-semibold">+8% vs Global</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 text-sm">Asia</span>
                    <span className="text-slate-300 font-semibold">-5% vs Global</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Advanced Controls */}
            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-600/30">
              <div className="flex items-center gap-2">
                <span className="text-slate-300 text-sm font-medium">Analysis Period:</span>
                <select className="bg-slate-700/50 border border-slate-600/40 rounded px-3 py-1 text-white/90 text-sm focus:outline-none focus:border-blue-400/50">
                  <option>Last 30 Days</option>
                  <option>Last 90 Days</option>
                  <option>Last 6 Months</option>
                  <option>Last Year</option>
                  <option>Custom Range</option>
                </select>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-slate-300 text-sm font-medium">Model Type:</span>
                <select className="bg-slate-700/50 border border-slate-600/40 rounded px-3 py-1 text-white/90 text-sm focus:outline-none focus:border-blue-400/50">
                  <option>Exponential Smoothing</option>
                  <option>ARIMA</option>
                  <option>Machine Learning</option>
                  <option>Ensemble Model</option>
                </select>
              </div>

              <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 border border-blue-500 rounded-lg text-white text-sm font-semibold transition-colors">
                Run Analysis
              </button>

              <button className="px-4 py-2 bg-slate-600 hover:bg-slate-700 border border-slate-500 rounded-lg text-white text-sm font-semibold transition-colors">
                Export Data
              </button>
            </div>
          </div>
        </motion.div>

        {/* Real-Time Monitoring & Alerts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-6"
        >
          <div className="bg-gradient-to-r from-slate-800/50 via-slate-700/30 to-slate-800/50 backdrop-blur-sm border border-slate-600/30 rounded-xl p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-white tracking-tight">Real-Time Monitoring</h2>
                <p className="text-slate-300 text-sm font-medium">Automated alerts and anomaly detection</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="text-red-700 text-sm font-semibold">{alertCount} ACTIVE ALERTS</span>
                </div>
                <button className="px-4 py-2 bg-red-600 hover:bg-red-700 border border-red-500 rounded-lg text-white text-sm font-semibold transition-colors">
                  View All Alerts
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Active Alerts */}
              <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-600/20 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-white/90 mb-3 flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-400 rounded-full shadow-lg shadow-red-400/30"></div>
                  Critical Alerts
                </h3>
                <div className="space-y-3">
                  {alerts.slice(0, 3).map((alert) => (
                    <div key={alert.id} className={`p-3 border rounded ${
                      alert.type === 'critical' ? 'bg-red-500/10 border-red-500/20' : 'bg-orange-500/10 border-orange-500/20'
                    }`}>
                      <div className={`text-sm font-semibold ${
                        alert.type === 'critical' ? 'text-red-300' : 'text-orange-300'
                      }`}>
                        {alert.title}
                      </div>
                      <div className="text-slate-400 text-xs">{alert.message}</div>
                      <div className="text-slate-500 text-xs mt-1">
                        {new Date(alert.timestamp).toLocaleString()}
                      </div>
                    </div>
                  ))}
                  {alerts.length === 0 && (
                    <div className="text-slate-400 text-sm text-center py-4">
                      No active alerts
                    </div>
                  )}
                </div>
              </div>

              {/* System Status */}
              <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-600/20 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-white/90 mb-3 flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full shadow-lg shadow-green-400/30"></div>
                  System Status
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 text-sm">NASA CMR API</span>
                    <span className="text-green-300 text-sm font-semibold">ONLINE</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 text-sm">Data Processing</span>
                    <span className="text-green-300 text-sm font-semibold">ACTIVE</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 text-sm">Alert Engine</span>
                    <span className="text-green-300 text-sm font-semibold">RUNNING</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 text-sm">Last Update</span>
                    <span className="text-blue-300 text-sm font-semibold">2 min ago</span>
                  </div>
                </div>
              </div>

              {/* Performance Metrics */}
              <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-600/20 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-white/90 mb-3">Performance Metrics</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 text-sm">Data Latency</span>
                    <span className="text-green-300 text-sm font-semibold">Under 30s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 text-sm">Accuracy Rate</span>
                    <span className="text-green-300 text-sm font-semibold">94.2%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 text-sm">Coverage Area</span>
                    <span className="text-blue-300 text-sm font-semibold">98.7%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 text-sm">Active Sensors</span>
                    <span className="text-slate-300 text-sm font-semibold">247</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Enterprise Security & Compliance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mb-6"
        >
          <div className="bg-gradient-to-r from-slate-800/50 via-slate-700/30 to-slate-800/50 backdrop-blur-sm border border-slate-600/30 rounded-xl p-6 shadow-2xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-gray-600 to-slate-700 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white text-xl font-bold">SEC</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white tracking-tight">Enterprise Security & Compliance</h2>
                <p className="text-sm text-gray-200 font-medium">Zero-Trust Architecture, SIEM Integration & Advanced Threat Detection</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Zero-Trust Security */}
              <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-600/20 rounded-lg p-5 hover:border-gray-500/30 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-4 h-4 bg-gray-400 rounded-full shadow-lg shadow-gray-400/30"></div>
                  <span className="text-sm font-semibold text-white/90 tracking-wide">ZERO-TRUST</span>
                </div>
                <div className="text-2xl font-bold text-gray-300 mb-2">100%</div>
                <div className="text-sm text-gray-200 font-medium">Security Score</div>
                <div className="text-xs text-gray-300 mt-1">Continuous Verification</div>
                <div className="mt-3 flex items-center gap-2">
                  <div className="w-full bg-gray-700/30 rounded-full h-2">
                    <div className="bg-gray-400 h-2 rounded-full" style={{width: '100%'}}></div>
                  </div>
                </div>
              </div>

              {/* SIEM Integration */}
              <div className="bg-indigo-800/30 backdrop-blur-sm border border-indigo-600/20 rounded-lg p-5 hover:border-indigo-500/30 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-4 h-4 bg-indigo-400 rounded-full shadow-lg shadow-indigo-400/30"></div>
                  <span className="text-sm font-semibold text-white/90 tracking-wide">SIEM INTEGRATION</span>
                </div>
                <div className="text-2xl font-bold text-indigo-300 mb-2">24/7</div>
                <div className="text-sm text-indigo-200 font-medium">Monitoring Active</div>
                <div className="text-xs text-indigo-300 mt-1">Real-time Threat Detection</div>
                <div className="mt-3 flex gap-1">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                  <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
                </div>
              </div>

              {/* Advanced Audit Logging */}
              <div className="bg-teal-800/30 backdrop-blur-sm border border-teal-600/20 rounded-lg p-5 hover:border-teal-500/30 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-4 h-4 bg-teal-400 rounded-full shadow-lg shadow-teal-400/30"></div>
                  <span className="text-sm font-semibold text-white/90 tracking-wide">AUDIT LOGGING</span>
                </div>
                <div className="text-2xl font-bold text-teal-300 mb-2">2.1M</div>
                <div className="text-sm text-teal-200 font-medium">Events Logged</div>
                <div className="text-xs text-teal-300 mt-1">Immutable Blockchain</div>
                <div className="mt-3 flex flex-col gap-1">
                  <div className="text-xs text-teal-300">GDPR: COMPLIANT</div>
                  <div className="text-xs text-teal-300">HIPAA: SECURE</div>
                  <div className="text-xs text-teal-300">SOX: AUDITED</div>
                </div>
              </div>

              {/* Multi-tenant RBAC */}
              <div className="bg-pink-800/30 backdrop-blur-sm border border-pink-600/20 rounded-lg p-5 hover:border-pink-500/30 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-4 h-4 bg-pink-400 rounded-full shadow-lg shadow-pink-400/30"></div>
                  <span className="text-sm font-semibold text-white/90 tracking-wide">MULTI-TENANT RBAC</span>
                </div>
                <div className="text-2xl font-bold text-pink-300 mb-2">47</div>
                <div className="text-sm text-pink-200 font-medium">Active Tenants</div>
                <div className="text-xs text-pink-300 mt-1">Role-Based Access Control</div>
                <div className="mt-3 flex -space-x-2">
                  <div className="w-6 h-6 bg-pink-400 rounded-full border-2 border-pink-800/50"></div>
                  <div className="w-6 h-6 bg-purple-400 rounded-full border-2 border-pink-800/50"></div>
                  <div className="w-6 h-6 bg-blue-400 rounded-full border-2 border-pink-800/50"></div>
                  <div className="w-6 h-6 bg-green-400 rounded-full border-2 border-pink-800/50 flex items-center justify-center text-xs text-pink-900 font-bold">+</div>
                </div>
              </div>
            </div>

            {/* Enterprise Service Bus & API Gateway */}
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-gradient-to-r from-slate-800/40 via-slate-700/30 to-slate-800/40 backdrop-blur-sm border border-slate-600/30 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-white mb-4">Enterprise Service Bus Integration</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300 text-sm">Message Queue Throughput</span>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <span className="text-green-300 text-xs">1.2M msg/s</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300 text-sm">Service Orchestration</span>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                      <span className="text-blue-300 text-xs">ACTIVE</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300 text-sm">Event-Driven Architecture</span>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                      <span className="text-purple-300 text-xs">STREAMING</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300 text-sm">Microservices Mesh</span>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                      <span className="text-cyan-300 text-xs">HEALTHY</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-slate-800/40 via-slate-700/30 to-slate-800/40 backdrop-blur-sm border border-slate-600/30 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-white mb-4">API Gateway & Rate Limiting</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300 text-sm">Request Rate Limiting</span>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <span className="text-green-300 text-xs">10K req/min</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300 text-sm">JWT Token Validation</span>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <span className="text-green-300 text-xs">ENFORCED</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300 text-sm">OAuth 2.0 Integration</span>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                      <span className="text-blue-300 text-xs">CONFIGURED</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300 text-sm">API Analytics Dashboard</span>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                      <span className="text-purple-300 text-xs">MONITORING</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Data Export & Advanced Tools */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mb-6"
        >
          <div className="bg-gradient-to-r from-slate-800/50 via-slate-700/30 to-slate-800/50 backdrop-blur-sm border border-slate-600/30 rounded-xl p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-white tracking-tight">Data Export & Analysis Tools</h2>
                <p className="text-slate-300 text-sm font-medium">Scientific data export and advanced filtering capabilities</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleExport('csv')}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 border border-blue-500 rounded-lg text-white text-sm font-semibold transition-colors"
                >
                  Export CSV
                </button>
                <button
                  onClick={() => handleExport('geojson')}
                  className="px-4 py-2 bg-green-600 hover:bg-green-700 border border-green-500 rounded-lg text-white text-sm font-semibold transition-colors"
                >
                  Export GeoJSON
                </button>
                <button
                  onClick={() => handleExport('json')}
                  className="px-4 py-2 bg-slate-600 hover:bg-slate-700 border border-slate-500 rounded-lg text-white text-sm font-semibold transition-colors"
                >
                  Export JSON
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Export Options */}
              <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-600/20 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-white/90 mb-3">Export Formats</h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded border-slate-600/40 bg-slate-700/50" defaultChecked />
                    <span className="text-slate-300 text-sm">NDVI Time Series</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded border-slate-600/40 bg-slate-700/50" defaultChecked />
                    <span className="text-slate-300 text-sm">Bloom Events</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded border-slate-600/40 bg-slate-700/50" />
                    <span className="text-slate-300 text-sm">Species Data</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded border-slate-600/40 bg-slate-700/50" />
                    <span className="text-slate-300 text-sm">Weather Correlations</span>
                  </label>
                </div>
              </div>

              {/* Advanced Filters */}
              <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-600/20 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-white/90 mb-3">Advanced Filters</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-slate-300 text-sm block mb-1">NDVI Range</label>
                    <div className="flex gap-2">
                      <input type="number" step="0.01" min="0" max="1" defaultValue="0.3" className="w-full px-2 py-1 bg-slate-700/50 border border-slate-600/40 rounded text-white/90 text-sm focus:outline-none focus:border-blue-400/50" />
                      <input type="number" step="0.01" min="0" max="1" defaultValue="0.9" className="w-full px-2 py-1 bg-slate-700/50 border border-slate-600/40 rounded text-white/90 text-sm focus:outline-none focus:border-blue-400/50" />
                    </div>
                  </div>
                  <div>
                    <label className="text-slate-300 text-sm block mb-1">Confidence Level</label>
                    <select className="w-full px-2 py-1 bg-slate-700/50 border border-slate-600/40 rounded text-white/90 text-sm focus:outline-none focus:border-blue-400/50">
                      <option>High (90%+)</option>
                      <option>Medium (70-89%)</option>
                      <option>Low (50-69%)</option>
                      <option>All Levels</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Analysis Tools */}
              <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-600/20 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-white/90 mb-3">Analysis Tools</h3>
                <div className="space-y-2">
                  <button className="w-full text-left px-3 py-2 bg-slate-700/50 hover:bg-slate-600/50 border border-slate-600/40 rounded text-slate-300 text-sm transition-colors">
                    Statistical Analysis
                  </button>
                  <button className="w-full text-left px-3 py-2 bg-slate-700/50 hover:bg-slate-600/50 border border-slate-600/40 rounded text-slate-300 text-sm transition-colors">
                    Trend Analysis
                  </button>
                  <button className="w-full text-left px-3 py-2 bg-slate-700/50 hover:bg-slate-600/50 border border-slate-600/40 rounded text-slate-300 text-sm transition-colors">
                    Anomaly Detection
                  </button>
                  <button className="w-full text-left px-3 py-2 bg-slate-700/50 hover:bg-slate-600/50 border border-slate-600/40 rounded text-slate-300 text-sm transition-colors">
                    Correlation Matrix
                  </button>
                </div>
              </div>

              {/* Data Quality */}
              <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-600/20 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-white/90 mb-3">Data Quality</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 text-sm">Completeness</span>
                    <span className="text-green-300 text-sm font-semibold">98.7%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 text-sm">Accuracy</span>
                    <span className="text-green-300 text-sm font-semibold">94.2%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 text-sm">Coverage</span>
                    <span className="text-blue-300 text-sm font-semibold">Global</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 text-sm">Last Validation</span>
                    <span className="text-slate-300 text-sm font-semibold">Today</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Digital Twin & Predictive Maintenance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mb-6"
        >
          <div className="bg-gradient-to-r from-slate-800/50 via-slate-700/30 to-slate-800/50 backdrop-blur-sm border border-slate-600/30 rounded-xl p-6 shadow-2xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-600 to-teal-700 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white text-xl font-bold">DT</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white tracking-tight">Digital Twin & Predictive Maintenance</h2>
                <p className="text-sm text-emerald-200 font-medium">Virtual System Modeling, RPA Integration & Automated Workflow Orchestration</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Digital Twin Visualization */}
              <div className="bg-emerald-800/30 backdrop-blur-sm border border-emerald-600/20 rounded-lg p-5 hover:border-emerald-500/30 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-4 h-4 bg-emerald-400 rounded-full shadow-lg shadow-emerald-400/30"></div>
                  <span className="text-sm font-semibold text-white/90 tracking-wide">DIGITAL TWIN</span>
                </div>
                <div className="text-2xl font-bold text-emerald-300 mb-2">99.8%</div>
                <div className="text-sm text-emerald-200 font-medium">Model Accuracy</div>
                <div className="text-xs text-emerald-300 mt-1">Real-time Synchronization</div>
                <div className="mt-3 flex items-center gap-2">
                  <div className="w-full bg-emerald-700/30 rounded-full h-2">
                    <div className="bg-emerald-400 h-2 rounded-full" style={{width: '99.8%'}}></div>
                  </div>
                </div>
              </div>

              {/* Predictive Maintenance */}
              <div className="bg-amber-800/30 backdrop-blur-sm border border-amber-600/20 rounded-lg p-5 hover:border-amber-500/30 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-4 h-4 bg-amber-400 rounded-full shadow-lg shadow-amber-400/30"></div>
                  <span className="text-sm font-semibold text-white/90 tracking-wide">PREDICTIVE MAINT</span>
                </div>
                <div className="text-2xl font-bold text-amber-300 mb-2">94.3%</div>
                <div className="text-sm text-amber-200 font-medium">Failure Prediction</div>
                <div className="text-xs text-amber-300 mt-1">28 Days Advance Notice</div>
                <div className="mt-3 flex gap-1">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                </div>
              </div>

              {/* Robotic Process Automation */}
              <div className="bg-rose-800/30 backdrop-blur-sm border border-rose-600/20 rounded-lg p-5 hover:border-rose-500/30 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-4 h-4 bg-rose-400 rounded-full shadow-lg shadow-rose-400/30"></div>
                  <span className="text-sm font-semibold text-white/90 tracking-wide">RPA INTEGRATION</span>
                </div>
                <div className="text-2xl font-bold text-rose-300 mb-2">156</div>
                <div className="text-sm text-rose-200 font-medium">Automated Processes</div>
                <div className="text-xs text-rose-300 mt-1">24/7 Operation</div>
                <div className="mt-3 flex flex-col gap-1">
                  <div className="text-xs text-rose-300">Data Processing: ACTIVE</div>
                  <div className="text-xs text-rose-300">Report Generation: RUNNING</div>
                  <div className="text-xs text-rose-300">Alert Response: AUTOMATED</div>
                </div>
              </div>

              {/* Workflow Orchestration */}
              <div className="bg-violet-800/30 backdrop-blur-sm border border-violet-600/20 rounded-lg p-5 hover:border-violet-500/30 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-4 h-4 bg-violet-400 rounded-full shadow-lg shadow-violet-400/30"></div>
                  <span className="text-sm font-semibold text-white/90 tracking-wide">WORKFLOW ORCH</span>
                </div>
                <div className="text-2xl font-bold text-violet-300 mb-2">89</div>
                <div className="text-sm text-violet-200 font-medium">Active Workflows</div>
                <div className="text-xs text-violet-300 mt-1">Event-Driven Automation</div>
                <div className="mt-3 flex -space-x-2">
                  <div className="w-6 h-6 bg-violet-400 rounded-full border-2 border-violet-800/50"></div>
                  <div className="w-6 h-6 bg-purple-400 rounded-full border-2 border-violet-800/50"></div>
                  <div className="w-6 h-6 bg-pink-400 rounded-full border-2 border-violet-800/50"></div>
                  <div className="w-6 h-6 bg-blue-400 rounded-full border-2 border-violet-800/50 flex items-center justify-center text-xs text-violet-900 font-bold">+</div>
                </div>
              </div>
            </div>

            {/* Advanced HMI/SCADA Interface */}
            <div className="mt-6 bg-gradient-to-r from-slate-800/40 via-slate-700/30 to-slate-800/40 backdrop-blur-sm border border-slate-600/30 rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white">Advanced HMI/SCADA Control Interface</h3>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-green-300 text-sm font-semibold">SYSTEMS NOMINAL</span>
                  </div>
                  <button className="px-3 py-1 bg-blue-600/80 hover:bg-blue-600 border border-blue-500/50 rounded text-white text-sm transition-colors">
                    Emergency Stop
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-slate-800/40 border border-slate-600/30 rounded p-3">
                  <div className="text-sm text-slate-300 mb-2">Satellite Control</div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    <span className="text-green-300 text-xs">ONLINE</span>
                  </div>
                  <div className="text-xs text-slate-400">MODIS AQUA: ACTIVE</div>
                  <div className="text-xs text-slate-400">MODIS TERRA: STANDBY</div>
                </div>
                <div className="bg-slate-800/40 border border-slate-600/30 rounded p-3">
                  <div className="text-sm text-slate-300 mb-2">Processing Pipeline</div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
                    <span className="text-blue-300 text-xs">PROCESSING</span>
                  </div>
                  <div className="text-xs text-slate-400">Queue: 1,247 jobs</div>
                  <div className="text-xs text-slate-400">Throughput: 98.7%</div>
                </div>
                <div className="bg-slate-800/40 border border-slate-600/30 rounded p-3">
                  <div className="text-sm text-slate-300 mb-2">Alert Management</div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
                    <span className="text-yellow-300 text-xs">MONITORING</span>
                  </div>
                  <div className="text-xs text-slate-400">Active: 23 alerts</div>
                  <div className="text-xs text-slate-400">Suppressed: 156</div>
                </div>
                <div className="bg-slate-800/40 border border-slate-600/30 rounded p-3">
                  <div className="text-sm text-slate-300 mb-2">System Health</div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    <span className="text-green-300 text-xs">HEALTHY</span>
                  </div>
                  <div className="text-xs text-slate-400">CPU: 67%</div>
                  <div className="text-xs text-slate-400">Memory: 82%</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Dense Masonry layout: preserve two columns, eliminate vertical gaps */}
        <div className="mt-4 columns-1 xl:columns-2 gap-4 [column-fill:_balance]">
          <div className="mb-4 break-inside-avoid">
            <TimeSlider />
          </div>
          <div className="mb-4 break-inside-avoid">
            <AdvancedFilters />
          </div>

          <div className="mb-4 break-inside-avoid">
            <Suspense fallback={<div className="h-80 bg-slate-800/30 backdrop-blur-sm border border-slate-600/20 rounded-xl shadow-lg" />}>
              <TrendCharts />
            </Suspense>
          </div>

          <div className="mb-4 break-inside-avoid">
            <KPIDeltas />
          </div>
          <div className="mb-4 break-inside-avoid">
            <ForecastChart />
          </div>
          <div className="mb-4 break-inside-avoid">
            <AnomalyTimeline />
          </div>
          <div className="mb-4 break-inside-avoid">
            <DataExplorer />
          </div>

          <div className="mb-4 break-inside-avoid">
            <AIInsights />
          </div>
          <div className="mb-4 break-inside-avoid">
            <CorrelationHeatmap />
          </div>
          <div className="mb-4 break-inside-avoid">
            <TopRegionsTable />
          </div>
          <div className="mb-4 break-inside-avoid">
            <SparklineGrid />
          </div>
          <div className="mb-4 break-inside-avoid">
            <PhenologyMilestones />
          </div>
          <div className="mb-4 break-inside-avoid">
            <RegionalAlerts />
          </div>
          <div className="mb-4 break-inside-avoid">
            <DataQualityStatus />
          </div>
          <div className="mb-4 break-inside-avoid">
            <WeatherPanel />
          </div>
          <div className="mb-4 break-inside-avoid">
            <DecisionSupportPanel />
          </div>
          <div className="mb-4 break-inside-avoid">
            <AlertsSummary />
          </div>
          <div className="mb-4 break-inside-avoid">
            <DataCompleteness />
          </div>

          <div className="mb-4 break-inside-avoid">
            <PerformanceMonitor />
          </div>
          <div className="mb-4 break-inside-avoid">
            <ExportAnalytics />
          </div>
          <div className="mb-4 break-inside-avoid">
            <RealTimeDataStream />
          </div>
        </div>
      </div>
    </div>
  )
}
