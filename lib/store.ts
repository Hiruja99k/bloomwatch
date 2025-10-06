import { create } from 'zustand'

type DateFilter = {
  selectedDate: string
  setSelectedDate: (date: string) => void
}

type Filters = {
  ndviRange: [number, number]
  regions: string[]
  intensity: 'low' | 'medium' | 'high'
  setNdviRange: (r: [number, number]) => void
  setRegions: (r: string[]) => void
  setIntensity: (i: 'low' | 'medium' | 'high') => void
  clear: () => void
}

export const useGlobalStore = create<DateFilter & Filters>((set) => ({
  selectedDate: new Date().toISOString().split('T')[0],
  setSelectedDate: (date) => set({ selectedDate: date }),

  ndviRange: [0.3, 0.8],
  regions: ['North America', 'Europe'],
  intensity: 'high',
  setNdviRange: (ndviRange) => set({ ndviRange }),
  setRegions: (regions) => set({ regions }),
  setIntensity: (intensity) => set({ intensity }),
  clear: () => set({ ndviRange: [0, 1], regions: [], intensity: 'low' }),
}))


