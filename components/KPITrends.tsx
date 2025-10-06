'use client'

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

interface KPITrendsProps {
  className?: string
}

export default function KPITrends({ className }: KPITrendsProps) {
  const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul']
  const data = {
    labels,
    datasets: [
      {
        label: 'NDVI',
        data: [0.52, 0.55, 0.57, 0.6, 0.62, 0.64, 0.66],
        borderColor: 'rgb(34,197,94)',
        backgroundColor: 'rgba(34,197,94,0.2)',
        tension: 0.3,
        fill: true,
        pointRadius: 0,
      },
      {
        label: 'Anomalies',
        data: [3, 4, 2, 5, 4, 3, 2],
        borderColor: 'rgb(59,130,246)',
        backgroundColor: 'rgba(59,130,246,0.15)',
        yAxisID: 'y1',
        tension: 0.3,
        fill: true,
        pointRadius: 0,
      },
    ],
  }

  const options = {
    responsive: true,
    plugins: {
      legend: {
        labels: { color: '#e5e7eb', usePointStyle: true, boxWidth: 8 },
      },
      tooltip: { mode: 'index' as const, intersect: false },
    },
    interaction: { mode: 'index' as const, intersect: false },
    scales: {
      y: { grid: { color: 'rgba(255,255,255,0.06)' }, ticks: { color: '#9ca3af' } },
      y1: { position: 'right' as const, grid: { drawOnChartArea: false }, ticks: { color: '#9ca3af' } },
      x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#9ca3af' } },
    },
  }

  return (
    <div className={`bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 ${className ?? ''}`}>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-white/90">KPI Trends</h3>
        <span className="text-xs text-white/60">Last 7 months</span>
      </div>
      <div className="h-64 xl:h-80">
        <Line data={data} options={options as any} />
      </div>
      <div className="mt-3 grid grid-cols-3 gap-3 text-center text-xs text-white/70">
        <div className="border border-white/10 rounded p-2">
          <div className="text-white/80">NDVI Avg</div>
          <div>{(data.datasets[0].data as number[]).reduce((a,b)=>a+b,0)/(labels.length) as any}</div>
        </div>
        <div className="border border-white/10 rounded p-2">
          <div className="text-white/80">Anomalies Avg</div>
          <div>{(data.datasets[1].data as number[]).reduce((a,b)=>a+b,0)/(labels.length) as any}</div>
        </div>
        <div className="border border-white/10 rounded p-2">
          <div className="text-white/80">Trend</div>
          <div>{((data.datasets[0].data as number[])[labels.length-1] - (data.datasets[0].data as number[])[0] > 0) ? 'Up' : 'Down'}</div>
        </div>
      </div>
    </div>
  )
}


