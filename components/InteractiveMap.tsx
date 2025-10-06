'use client'

import { useEffect, useRef, useState } from 'react'
import { MapContainer, TileLayer, CircleMarker, Popup, useMap, LayersControl } from 'react-leaflet'
import L from 'leaflet'
import { useGlobalStore } from '@/lib/store'
import 'leaflet/dist/leaflet.css'

// Fix for default markers in React Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

interface BloomData {
  id: string
  lat: number
  lng: number
  ndvi: number
  evi: number
  intensity: number
  region: string
  date: string
  bloom_detected: boolean
  bloom_type: string
  species_hints: string[]
  ecological_notes: string[]
  insights: string[]
  nasa_data_available?: boolean
}

function MapController({ selectedDate }: { selectedDate: string }) {
  const map = useMap()

  useEffect(() => {
    // Update map based on selected date
    // This would typically fetch new data based on the date
  }, [selectedDate])

  return null
}

export default function InteractiveMap() {
  const { selectedDate } = useGlobalStore()
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null)
  const [bloomData, setBloomData] = useState<BloomData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchBloomData = async () => {
      try {
        setLoading(true)
        const response = await fetch('http://localhost:5000/api/bloom-data')
        if (!response.ok) throw new Error('Failed to fetch bloom data')
        const result = await response.json()
        setBloomData(result.data)
        setError(null)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error')
        console.error('Error fetching bloom data:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchBloomData()
  }, [])

  const getColorFromIntensity = (intensity: number) => {
    if (intensity >= 80) return '#22c55e' // Green
    if (intensity >= 60) return '#eab308' // Yellow
    if (intensity >= 40) return '#f97316' // Orange
    return '#ef4444' // Red
  }

  const getRadiusFromIntensity = (intensity: number) => {
    return Math.max(8, intensity / 5)
  }

  const gibsDate = selectedDate // YYYY-MM-DD expected by GIBS

  return (
    <div className="h-full w-full rounded-3xl overflow-hidden bg-white/5 backdrop-blur-sm border border-white/20 shadow-2xl shadow-black/20">
      <MapContainer
        center={[20, 0]}
        zoom={2}
        style={{ height: '100%', width: '100%' }}
        className="z-0"
      >
        <LayersControl position="topright">
          <LayersControl.BaseLayer checked name="OpenStreetMap">
            <TileLayer
              attribution='&copy; OpenStreetMap contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
          </LayersControl.BaseLayer>
          <LayersControl.BaseLayer name="Carto Dark">
            <TileLayer
              attribution='&copy; Carto'
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            />
          </LayersControl.BaseLayer>

          {/* OpenWeatherMap Overlays */}
          <LayersControl.Overlay checked name="Weather Clouds">
            <TileLayer url="https://tile.openweathermap.org/map/clouds_new/{z}/{x}/{y}.png?appid=516b7949be3e052f3da008d3045fcc25" opacity={0.5} />
          </LayersControl.Overlay>
          <LayersControl.Overlay name="Precipitation">
            <TileLayer url="https://tile.openweathermap.org/map/precipitation_new/{z}/{x}/{y}.png?appid=516b7949be3e052f3da008d3045fcc25" opacity={0.5} />
          </LayersControl.Overlay>
          <LayersControl.Overlay name="Temperature">
            <TileLayer url="https://tile.openweathermap.org/map/temp_new/{z}/{x}/{y}.png?appid=516b7949be3e052f3da008d3045fcc25" opacity={0.5} />
          </LayersControl.Overlay>

          {/* NASA GIBS layers */}
          <LayersControl.Overlay name="NASA True Color (MODIS)">
            <TileLayer
              attribution='Imagery courtesy NASA GIBS'
              url={`https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/MODIS_Terra_CorrectedReflectance_TrueColor/default/${gibsDate}/GoogleMapsCompatible_Level9/{z}/{y}/{x}.jpg`}
              opacity={0.8}
            />
          </LayersControl.Overlay>
          <LayersControl.Overlay name="NASA NDVI (MODIS 16-day)">
            <TileLayer
              attribution='NDVI from NASA GIBS'
              url={`https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/MODIS_Terra_NDVI_16Day/default/${gibsDate}/GoogleMapsCompatible_Level6/{z}/{y}/{x}.png`}
              opacity={0.7}
            />
          </LayersControl.Overlay>
        </LayersControl>
        
        <MapController selectedDate={selectedDate} />
        
        {bloomData.map((point) => (
          <CircleMarker
            key={point.id}
            center={[point.lat, point.lng]}
            radius={getRadiusFromIntensity(point.intensity)}
            pathOptions={{
              color: point.bloom_detected ? '#ff6b6b' : getColorFromIntensity(point.intensity),
              fillColor: point.bloom_detected ? '#ff6b6b' : getColorFromIntensity(point.intensity),
              fillOpacity: 0.7,
              weight: point.bloom_detected ? 3 : 2,
            }}
            eventHandlers={{
              click: () => setSelectedRegion(point.region),
            }}
          >
            <Popup className="custom-popup">
              <div className="p-4 min-w-64">
                <h3 className="font-semibold text-lg text-zinc-900 mb-2">{point.region}</h3>
                {point.bloom_detected && (
                  <div className="mb-3 p-2 bg-pink-100 rounded-lg">
                    <div className="text-pink-800 font-medium text-sm">
                      🌸 Bloom Event: {point.bloom_type.replace('_', ' ').toUpperCase()}
                    </div>
                  </div>
                )}
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-zinc-600">NDVI:</span>
                    <span className="font-medium">{point.ndvi.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-600">EVI:</span>
                    <span className="font-medium">{point.evi.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-600">Intensity:</span>
                    <span className="font-medium">{point.intensity}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-600">Date:</span>
                    <span className="font-medium">{point.date}</span>
                  </div>
                </div>
                {point.species_hints.length > 0 && (
                  <div className="mt-3">
                    <h4 className="font-medium text-zinc-900 mb-1">Potential Species:</h4>
                    <ul className="text-xs text-zinc-600 space-y-1">
                      {point.species_hints.map((species, index) => (
                        <li key={index}>- {species}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {point.ecological_notes.length > 0 && (
                  <div className="mt-3">
                    <h4 className="font-medium text-zinc-900 mb-1">Ecological Notes:</h4>
                    <ul className="text-xs text-zinc-600 space-y-1">
                      {point.ecological_notes.map((note, index) => (
                        <li key={index}>- {note}</li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="mt-3">
                  <h4 className="font-medium text-zinc-900 mb-1">NASA Earth Observations:</h4>
                  <ul className="text-xs text-zinc-600 space-y-1">
                    {point.insights.map((insight, index) => (
                      <li key={index}>- {insight}</li>
                    ))}
                  </ul>
                  {point.nasa_data_available && (
                    <div className="mt-2 text-xs text-blue-600 font-medium">
                      ✓ Real NASA satellite data available
                    </div>
                  )}
                </div>
              </div>
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  )
}
