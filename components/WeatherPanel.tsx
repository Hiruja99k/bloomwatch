'use client'

import useSWR from 'swr'
import { fetchWeather } from '@/lib/api'

const tracked = [
  { name: 'Amazon Basin', lat: -3.4653, lon: -62.2159 },
  { name: 'Southeast Asia', lat: 13.7563, lon: 100.5018 },
  { name: 'Great Plains', lat: 39.0997, lon: -94.5786 },
]

export default function WeatherPanel() {
  return (
    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-white/90">Weather Snapshot</h3>
        <span className="text-xs text-white/60">OpenWeather</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {tracked.map((t) => (
          <WeatherCard key={t.name} name={t.name} lat={t.lat} lon={t.lon} />
        ))}
      </div>
    </div>
  )
}

function WeatherCard({ name, lat, lon }: { name: string; lat: number; lon: number }) {
  const { data, error, isLoading } = useSWR(['weather', lat, lon], () => fetchWeather(lat, lon), { refreshInterval: 300000 })
  return (
    <div className="border border-white/10 rounded-lg p-3">
      <div className="text-xs text-white/60 mb-1">{name}</div>
      {isLoading && <div className="text-white/60 text-xs">Loading...</div>}
      {error && <div className="text-red-400 text-xs">Failed to load</div>}
      {data && (
        <div className="text-sm text-white/80 space-y-1">
          <div className="flex justify-between"><span>Temp</span><span>{data.tempC.toFixed(1)}°C</span></div>
          <div className="flex justify-between"><span>Humidity</span><span>{data.humidity}%</span></div>
          <div className="flex justify-between"><span>Wind</span><span>{data.windKph.toFixed(1)} km/h</span></div>
          <div className="flex justify-between"><span>Conditions</span><span className="capitalize">{data.description}</span></div>
        </div>
      )}
    </div>
  )
}


