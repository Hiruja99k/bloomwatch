'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { useGlobalStore } from '@/lib/store'

interface FilterOption {
  id: string
  name: string
  type: 'range' | 'select' | 'multiselect' | 'date'
  options?: string[]
  min?: number
  max?: number
  value?: any
}

const filterOptions: FilterOption[] = [
  {
    id: '1',
    name: 'NDVI Range',
    type: 'range',
    min: 0,
    max: 1,
    value: [0.3, 0.8]
  },
  {
    id: '2',
    name: 'Region',
    type: 'multiselect',
    options: ['North America', 'Europe', 'Asia', 'South America', 'Africa', 'Oceania'],
    value: ['North America', 'Europe']
  },
  {
    id: '3',
    name: 'Intensity Level',
    type: 'select',
    options: ['Low (0-40%)', 'Medium (40-70%)', 'High (70-100%)'],
    value: 'High (70-100%)'
  },
  {
    id: '4',
    name: 'Time Period',
    type: 'date',
    value: 'Last 30 days'
  }
]

export default function AdvancedFilters() {
  const { ndviRange, regions, intensity, setNdviRange, setRegions, setIntensity, clear } = useGlobalStore()
  const [activeFilters, setActiveFilters] = useState<number>(0)
  const [isFiltering, setIsFiltering] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const handleFilterChange = (filterId: string, value: any) => {
    setIsFiltering(true)
    // Simulate filtering process
    setTimeout(() => setIsFiltering(false), 1000)
  }

  const clearAllFilters = () => {
    setActiveFilters(0)
    setSearchQuery('')
    clear()
    setIsFiltering(true)
    setTimeout(() => setIsFiltering(false), 500)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/5 backdrop-blur-sm border border-white/20 rounded-xl p-4"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm font-medium text-white/90">Advanced Filters</h3>
        <div className="flex items-center gap-2">
          {isFiltering && (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-4 h-4 border-2 border-orange-400/30 border-t-orange-400 rounded-full"
            />
          )}
          <span className="text-xs text-white/60">Active</span>
        </div>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search vegetation data, regions, or insights..."
            className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl text-white/90 placeholder-white/50 focus:outline-none focus:border-white/40 focus:bg-white/15 transition-all duration-300"
          />
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            <svg className="w-5 h-5 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Filter Options */}
      <div className="space-y-4">
        {filterOptions.map((filter, index) => (
          <motion.div
            key={filter.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-4 bg-white/5 rounded-2xl border border-white/10"
          >
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-light text-white/90">{filter.name}</h4>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                <span className="text-xs text-white/60 font-light">Active</span>
              </div>
            </div>
            
            {filter.type === 'range' && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-white/60 font-light">
                  <span>{filter.min}</span>
                  <span>{filter.max}</span>
                </div>
                <input
                  type="range"
                  min={filter.min}
                  max={filter.max}
                  step="0.1"
                  value={ndviRange[1]}
                  onChange={(e) => setNdviRange([ndviRange[0], parseFloat(e.target.value)])}
                  className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex items-center justify-between text-xs text-white/80 font-light">
                  <span>{ndviRange[0]}</span>
                  <span>{ndviRange[1]}</span>
                </div>
              </div>
            )}
            
            {filter.type === 'select' && (
              <select value={intensity} onChange={(e) => setIntensity(e.target.value as any)} className="w-full px-3 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white/90 focus:outline-none focus:border-white/40 transition-all duration-300">
                {filter.options?.map((option) => (
                  <option key={option} value={option} className="bg-zinc-800 text-white">
                    {option}
                  </option>
                ))}
              </select>
            )}
            
            {filter.type === 'multiselect' && (
              <div className="space-y-2">
                {filter.options?.map((option) => (
                  <label key={option} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={regions.includes(option)}
                      onChange={(e) => {
                        if (e.target.checked) setRegions([...regions, option])
                        else setRegions(regions.filter((r) => r !== option))
                      }}
                      className="w-4 h-4 bg-white/10 border border-white/20 rounded focus:ring-2 focus:ring-orange-400/50"
                    />
                    <span className="text-xs text-white/80 font-light">{option}</span>
                  </label>
                ))}
              </div>
            )}
            
            {filter.type === 'date' && (
              <div className="flex gap-2">
                <select className="flex-1 px-3 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white/90 focus:outline-none focus:border-white/40 transition-all duration-300">
                  <option value="last7days" className="bg-zinc-800 text-white">Last 7 days</option>
                  <option value="last30days" className="bg-zinc-800 text-white">Last 30 days</option>
                  <option value="last90days" className="bg-zinc-800 text-white">Last 90 days</option>
                  <option value="lastyear" className="bg-zinc-800 text-white">Last year</option>
                </select>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Filter Actions */}
      <div className="mt-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={clearAllFilters}
            className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl text-sm font-light text-white/80 transition-all duration-300"
          >
            Clear All
          </button>
          <button className="px-4 py-2 bg-gradient-to-r from-orange-400/20 to-red-400/20 hover:from-orange-400/30 hover:to-red-400/30 border border-orange-400/20 rounded-xl text-sm font-light text-white/90 transition-all duration-300">
            Apply Filters
          </button>
        </div>
        <div className="text-xs text-white/60 font-light">
          {activeFilters} filters active
        </div>
      </div>

      {/* Filter Results Summary */}
      <div className="mt-6 p-4 bg-white/5 rounded-2xl border border-white/10">
        <div className="text-sm text-white/80 font-light leading-relaxed">
          <span className="font-light">Filter Results:</span> Showing 1,247 data points matching your criteria. 
          Use advanced filters to narrow down results and focus on specific vegetation patterns, 
          regions, or time periods of interest.
        </div>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 16px;
          width: 16px;
          border-radius: 50%;
          background: #f97316;
          cursor: pointer;
          border: 2px solid #ffffff;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }
        .slider::-moz-range-thumb {
          height: 16px;
          width: 16px;
          border-radius: 50%;
          background: #f97316;
          cursor: pointer;
          border: 2px solid #ffffff;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }
      `}</style>
    </motion.div>
  )
}
