'use client'

import * as d3 from 'd3'
import { useEffect, useRef } from 'react'

const metrics = ['NDVI', 'Moisture', 'Temp', 'Precip', 'Anomaly']
const matrix: number[][] = [
  [1, 0.62, -0.41, 0.35, -0.58],
  [0.62, 1, -0.55, 0.48, -0.44],
  [-0.41, -0.55, 1, -0.32, 0.51],
  [0.35, 0.48, -0.32, 1, -0.27],
  [-0.58, -0.44, 0.51, -0.27, 1],
]

export default function CorrelationHeatmap() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const width = 420
    const height = 380
    const margin = { top: 24, right: 12, bottom: 12, left: 48 }

    ref.current.innerHTML = ''
    const svg = d3
      .select(ref.current)
      .append('svg')
      .attr('width', width)
      .attr('height', height)
      .attr('viewBox', `0 0 ${width} ${height}`)

    const x = d3.scaleBand().domain(metrics).range([margin.left, width - margin.right]).padding(0.05)
    const y = d3.scaleBand().domain(metrics).range([margin.top, height - margin.bottom]).padding(0.05)

    const color = d3
      .scaleSequential(d3.interpolateRdBu)
      .domain([1, -1]) // reversed so red=positive, blue=negative

    svg
      .selectAll('rect')
      .data(matrix.flatMap((row, i) => row.map((v, j) => ({ i, j, v }))))
      .enter()
      .append('rect')
      .attr('x', (d) => x(metrics[d.j])!)
      .attr('y', (d) => y(metrics[d.i])!)
      .attr('width', x.bandwidth())
      .attr('height', y.bandwidth())
      .attr('fill', (d) => color(d.v) as string)
      .attr('rx', 3)

    const axis = (g: d3.Selection<SVGGElement, unknown, null, undefined>, scale: d3.ScaleBand<string>, orient: 'left' | 'top') => {
      const axisSel = orient === 'left' ? d3.axisLeft(scale) : d3.axisTop(scale)
      g.call(axisSel as any)
      g.selectAll('text').attr('fill', '#d1d5db').attr('font-size', 10)
      g.selectAll('line, path').attr('stroke', 'rgba(255,255,255,0.1)')
    }

    svg.append('g').attr('transform', `translate(0,${margin.top})`).call((g) => axis(g as any, x, 'top'))
    svg.append('g').attr('transform', `translate(${margin.left},0)`).call((g) => axis(g as any, y, 'left'))
  }, [])

  return (
    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-white/90">Metric Correlations</h3>
        <span className="text-xs text-white/60">-1 to 1</span>
      </div>
      <div ref={ref} className="overflow-hidden"></div>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs text-white/70">
        <div className="border border-white/10 rounded p-2">
          <div className="text-white/80">Strong +</div>
          <div>NDVI with Moisture</div>
        </div>
        <div className="border border-white/10 rounded p-2">
          <div className="text-white/80">Strong -</div>
          <div>NDVI with Temp</div>
        </div>
        <div className="border border-white/10 rounded p-2">
          <div className="text-white/80">Moderate</div>
          <div>Precip with Anomaly</div>
        </div>
      </div>
    </div>
  )
}


