'use client'

import { useMemo } from 'react'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend)

function ema(values: number[], period: number) {
  const k = 2 / (period + 1)
  let emaPrev = values[0]
  const out: number[] = [emaPrev]
  for (let i = 1; i < values.length; i++) {
    emaPrev = values[i] * k + emaPrev * (1 - k)
    out.push(emaPrev)
  }
  return out
}

export default function ForecastChart() {
  const bloomHistory = [12, 15, 18, 22, 25, 28, 32, 35, 37] // Active bloom count history
  const labels = ['Week -8', '-7', '-6', '-5', '-4', '-3', '-2', '-1', 'Now', '+1', '+2', '+3']

  const { hist, proj } = useMemo(() => {
    const smooth = ema(bloomHistory, 3)
    const last = smooth[smooth.length - 1]
    const trend = last - smooth[smooth.length - 2]
    const proj = [Math.max(0, last + trend * 0.8), Math.max(0, last + trend * 0.6), Math.max(0, last + trend * 0.4)]
    return { hist: smooth, proj }
  }, [])

  const data = {
    labels,
    datasets: [
      {
        label: 'Active Blooms (EMA)',
        data: [...hist, null, null, null],
        borderColor: 'rgb(236,72,153)',
        backgroundColor: 'rgba(236,72,153,0.2)',
        tension: 0.3,
        fill: true,
        spanGaps: true,
        pointRadius: 0,
      },
      {
        label: 'Bloom Forecast',
        data: new Array(hist.length - 1).fill(null).concat([hist[hist.length-1], ...proj]),
        borderColor: 'rgb(168,85,247)',
        backgroundColor: 'rgba(168,85,247,0.15)',
        borderDash: [6, 6],
        tension: 0.3,
        fill: true,
        spanGaps: true,
        pointRadius: 0,
      },
    ],
  }

  const options = {
    responsive: true,
    plugins: {
      legend: { labels: { color: '#e5e7eb', usePointStyle: true, boxWidth: 8 } },
      tooltip: { mode: 'index' as const, intersect: false },
    },
    interaction: { mode: 'index' as const, intersect: false },
    scales: {
      y: { grid: { color: 'rgba(255,255,255,0.06)' }, ticks: { color: '#9ca3af' } },
      x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#9ca3af' } },
    },
  }

  return (
    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-white/90">Bloom Forecast</h3>
        <span className="text-xs text-white/60">NASA AI-powered</span>
      </div>
      <div className="h-56">
        <Line data={data} options={options as any} />
      </div>
      <div className="mt-3 grid grid-cols-3 gap-3 text-center text-xs text-white/70">
        <div className="border border-white/10 rounded p-2">
          <div className="text-white/80">AI Confidence</div>
          <div className="text-pink-300 font-medium">High</div>
        </div>
        <div className="border border-white/10 rounded p-2">
          <div className="text-white/80">Next Week</div>
          <div className="text-purple-300 font-medium">{Math.round(proj[0])} blooms</div>
        </div>
        <div className="border border-white/10 rounded p-2">
          <div className="text-white/80">Peak Forecast</div>
          <div className="text-purple-300 font-medium">{Math.round(Math.max(...proj))} blooms</div>
        </div>
      </div>
    </div>
  )
}


