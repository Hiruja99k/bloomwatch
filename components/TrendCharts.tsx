'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import * as d3 from 'd3'

interface TrendData {
  date: string
  ndvi: number
  evi: number
  intensity: number
}

export default function TrendCharts() {
  const [selectedMetric, setSelectedMetric] = useState<'ndvi' | 'evi' | 'intensity'>('intensity')
  const [selectedRegion, setSelectedRegion] = useState('Global')
  const [trendData, setTrendData] = useState<TrendData[]>([])
  const [loading, setLoading] = useState(true)
  const svgRef = useRef<SVGSVGElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const regions = ['Global', 'North America', 'Europe', 'Asia', 'South America', 'Africa', 'Oceania']

  useEffect(() => {
    const fetchTrendData = async () => {
      try {
        setLoading(true)
        const response = await fetch(`http://localhost:5000/api/trend-data?region=${selectedRegion}`)
        if (!response.ok) throw new Error('Failed to fetch trend data')
        const result = await response.json()
        setTrendData(result.data)
      } catch (err) {
        console.error('Error fetching trend data:', err)
        setTrendData([])
      } finally {
        setLoading(false)
      }
    }

    fetchTrendData()
  }, [selectedRegion])

  useEffect(() => {
    if (!svgRef.current || trendData.length === 0) return

    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()

    const margin = { top: 24, right: 32, bottom: 44, left: 48 }
    const outerWidth = (containerRef.current?.clientWidth || 600)
    const outerHeight = Math.max(320, Math.min(520, Math.round(outerWidth * 0.5)))
    const width = outerWidth - margin.left - margin.right
    const height = outerHeight - margin.top - margin.bottom

    const g = svg
      .attr('width', outerWidth)
      .attr('height', outerHeight)
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`)

    // Parse dates
    const parseDate = d3.timeParse('%Y-%m-%d')
    const data = trendData.map(d => ({
      ...d,
      date: parseDate(d.date)!
    }))

    // Scales
    const xScale = d3
      .scaleTime()
      .domain(d3.extent(data, d => d.date) as [Date, Date])
      .range([0, width])

    const yScale = d3
      .scaleLinear()
      .domain([0, d3.max(data, d => d[selectedMetric])! * 1.1])
      .range([height, 0])

    // Line generator
    const line = d3
      .line<TrendData & { date: Date }>()
      .x(d => xScale(d.date))
      .y(d => yScale(d[selectedMetric]))
      .curve(d3.curveMonotoneX)

    // Add gradient
    const gradient = svg
      .append('defs')
      .append('linearGradient')
      .attr('id', 'area-gradient')
      .attr('gradientUnits', 'userSpaceOnUse')
      .attr('x1', 0)
      .attr('y1', yScale(0))
      .attr('x2', 0)
      .attr('y2', yScale(d3.max(data, d => d[selectedMetric])!))

    gradient
      .append('stop')
      .attr('offset', '0%')
      .attr('stop-color', '#22c55e')
      .attr('stop-opacity', 0.3)

    gradient
      .append('stop')
      .attr('offset', '100%')
      .attr('stop-color', '#22c55e')
      .attr('stop-opacity', 0)

    // Add area
    const area = d3
      .area<TrendData & { date: Date }>()
      .x(d => xScale(d.date))
      .y0(yScale(0))
      .y1(d => yScale(d[selectedMetric]))
      .curve(d3.curveMonotoneX)

    g.append('path')
      .datum(data)
      .attr('fill', 'url(#area-gradient)')
      .attr('d', area)

    // Add line
    g.append('path')
      .datum(data)
      .attr('fill', 'none')
      .attr('stroke', '#22c55e')
      .attr('stroke-width', 2)
      .attr('d', line)

    // Add dots
    g.selectAll('.dot')
      .data(data)
      .enter()
      .append('circle')
      .attr('class', 'dot')
      .attr('cx', d => xScale(d.date))
      .attr('cy', d => yScale(d[selectedMetric]))
      .attr('r', 3)
      .attr('fill', '#22c55e')
      .attr('stroke', '#ffffff')
      .attr('stroke-width', 1)

    // Add axes
    g.append('g')
      .attr('transform', `translate(0,${height})`)
      .call(d3.axisBottom(xScale).ticks(6).tickFormat(d3.timeFormat('%b')) as any)

    g.append('g')
      .call(d3.axisLeft(yScale).ticks(6).tickFormat((d: any) => Number(d).toFixed(2)) as any)

    // Add axis labels
    g.append('text')
      .attr('transform', 'rotate(-90)')
      .attr('y', 0 - margin.left)
      .attr('x', 0 - (height / 2))
      .attr('dy', '1em')
      .style('text-anchor', 'middle')
      .style('fill', '#9ca3af')
      .style('font-size', '12px')
      .text(selectedMetric.toUpperCase())

  }, [selectedMetric, selectedRegion])

  const getMetricLabel = (metric: string) => {
    switch (metric) {
      case 'ndvi': return 'NDVI (Normalized Difference Vegetation Index)'
      case 'evi': return 'EVI (Enhanced Vegetation Index)'
      case 'intensity': return 'Bloom Intensity (%)'
      default: return metric
    }
  }

  const getMetricColor = (metric: string) => {
    switch (metric) {
      case 'ndvi': return 'text-blue-400'
      case 'evi': return 'text-green-400'
      case 'intensity': return 'text-yellow-400'
      default: return 'text-zinc-400'
    }
  }

  return (
    <div className="bg-white/5 backdrop-blur-sm border border-white/20 rounded-xl p-4">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm font-medium text-white/90">Whispers of Change</h3>
        <div className="flex items-center gap-2">
          <select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            className="px-3 py-1 bg-white/10 backdrop-blur-sm border border-white/20 rounded text-xs text-white/90 focus:outline-none focus:border-white/40 focus:bg-white/15 transition-all duration-300"
          >
            {regions.map(region => (
              <option key={region} value={region} className="bg-zinc-800 text-white">{region}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-4">
        {/* Metric Selector */}
        <div className="flex gap-3">
          {(['ndvi', 'evi', 'intensity'] as const).map((metric) => (
            <button
              key={metric}
              onClick={() => setSelectedMetric(metric)}
              className={`px-4 py-2 rounded-2xl text-sm font-light transition-all duration-300 ${
                selectedMetric === metric
                  ? 'bg-white/15 text-white/95 border border-white/30'
                  : 'bg-white/5 text-white/70 border border-white/20 hover:bg-white/10 hover:text-white/90 hover:border-white/30'
              }`}
            >
              {metric.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Chart */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-3">
          <div className="text-xs text-white/70 mb-2">
            {getMetricLabel(selectedMetric)} - {selectedRegion}
          </div>
          <div ref={containerRef} className="w-full">
            <svg ref={svgRef} className="w-full h-auto"></svg>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
            <div className="text-xs text-white/60 mb-2 font-light">Current</div>
            <div className={`text-lg font-light ${getMetricColor(selectedMetric)}`}>
              {trendData.length > 0 ? trendData[trendData.length - 1][selectedMetric].toFixed(2) : 'N/A'}
            </div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
            <div className="text-xs text-white/60 mb-2 font-light">Peak</div>
            <div className={`text-lg font-light ${getMetricColor(selectedMetric)}`}>
              {trendData.length > 0 ? Math.max(...trendData.map(d => d[selectedMetric])).toFixed(2) : 'N/A'}
            </div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
            <div className="text-xs text-white/60 mb-2 font-light">Avg</div>
            <div className={`text-lg font-light ${getMetricColor(selectedMetric)}`}>
              {trendData.length > 0 ? (trendData.reduce((sum, d) => sum + d[selectedMetric], 0) / trendData.length).toFixed(2) : 'N/A'}
            </div>
          </div>
        </div>

        {/* Insights */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4"
        >
          <div className="text-xs text-white/80 leading-relaxed">
            <span className="font-light">NASA Earth Observations:</span> {selectedRegion} shows{' '}
            {trendData.length > 0 && (
              <>
                {selectedMetric === 'intensity'
                  ? `${trendData[trendData.length - 1].intensity}% bloom intensity`
                  : `${selectedMetric.toUpperCase()} of ${trendData[trendData.length - 1][selectedMetric].toFixed(2)}`
                } with a{' '}
                {trendData.length > 1 && trendData[trendData.length - 1][selectedMetric] > trendData[trendData.length - 2][selectedMetric]
                  ? 'rising'
                  : 'declining'
                } trend from satellite data.
              </>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
