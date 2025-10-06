import axios from 'axios'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

export interface BloomData {
  id: string
  lat: number
  lng: number
  ndvi: number
  evi: number
  intensity: number
  region: string
  date: string
  insights: string[]
}

export interface TrendData {
  date: string
  ndvi: number
  evi: number
  intensity: number
}

export interface GlobalStats {
  avg_ndvi: number
  avg_evi: number
  avg_intensity: number
  total_points: number
}

export interface RegionalStats {
  avg_ndvi: number
  avg_evi: number
  avg_intensity: number
  point_count: number
}

export interface InsightsData {
  global_stats: GlobalStats
  regional_stats: Record<string, RegionalStats>
  timestamp: string
}

export const bloomAPI = {
  // Get all bloom data
  async getAllBloomData(): Promise<BloomData[]> {
    try {
      const response = await api.get('/bloom-data')
      return response.data.data
    } catch (error) {
      console.error('Error fetching bloom data:', error)
      throw error
    }
  },

  // Get bloom data by region
  async getBloomDataByRegion(region: string): Promise<BloomData[]> {
    try {
      const response = await api.get(`/bloom-data/${region}`)
      return response.data.data
    } catch (error) {
      console.error(`Error fetching bloom data for ${region}:`, error)
      throw error
    }
  },

  // Get trend data
  async getTrendData(region: string = 'Global', months: number = 12): Promise<TrendData[]> {
    try {
      const response = await api.get('/trend-data', {
        params: { region, months }
      })
      return response.data.data
    } catch (error) {
      console.error('Error fetching trend data:', error)
      throw error
    }
  },

  // Get insights and analytics
  async getInsights(): Promise<InsightsData> {
    try {
      const response = await api.get('/insights')
      return response.data
    } catch (error) {
      console.error('Error fetching insights:', error)
      throw error
    }
  },

  // Health check
  async healthCheck(): Promise<boolean> {
    try {
      const response = await api.get('/health')
      return response.data.status === 'healthy'
    } catch (error) {
      console.error('API health check failed:', error)
      return false
    }
  }
}

export default bloomAPI

// Weather utilities (OpenWeatherMap)
export const OPEN_WEATHER_API_KEY = '516b7949be3e052f3da008d3045fcc25'

export interface Weather {
  tempC: number
  humidity: number
  windKph: number
  description: string
}

export async function fetchWeather(lat: number, lon: number): Promise<Weather> {
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${OPEN_WEATHER_API_KEY}&units=metric`
  const res = await fetch(url)
  if (!res.ok) throw new Error('Failed to fetch weather')
  const json = await res.json()
  return {
    tempC: json.main.temp,
    humidity: json.main.humidity,
    windKph: json.wind.speed * 3.6,
    description: json.weather?.[0]?.description ?? 'n/a',
  }
}