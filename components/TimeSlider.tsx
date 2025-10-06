'use client'

import { useState, useEffect } from 'react'
import { useGlobalStore } from '@/lib/store'
import { motion } from 'framer-motion'

interface TimeSliderProps {
  onDateChange?: (date: string) => void
}

export default function TimeSlider({ onDateChange }: TimeSliderProps) {
  const { selectedDate, setSelectedDate } = useGlobalStore()
  const [isPlaying, setIsPlaying] = useState(false)

  // Generate dates for the last 12 months
  const generateDates = () => {
    const dates = []
    const today = new Date()
    for (let i = 11; i >= 0; i--) {
      const date = new Date(today)
      date.setMonth(date.getMonth() - i)
      dates.push(date.toISOString().split('T')[0])
    }
    return dates
  }

  const dates = generateDates()

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      year: 'numeric' 
    })
  }

  const handleDateChange = (date: string) => {
    setSelectedDate(date)
    onDateChange?.(date)
  }

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const handleNext = () => {
    const currentIndex = dates.indexOf(selectedDate)
    if (currentIndex < dates.length - 1) {
      const nextDate = dates[currentIndex + 1]
      handleDateChange(nextDate)
    }
  }

  const handlePrevious = () => {
    const currentIndex = dates.indexOf(selectedDate)
    if (currentIndex > 0) {
      const prevDate = dates[currentIndex - 1]
      handleDateChange(prevDate)
    }
  }

  // Auto-play functionality
  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        const currentIndex = dates.indexOf(selectedDate)
        if (currentIndex < dates.length - 1) {
          const nextDate = dates[currentIndex + 1]
          handleDateChange(nextDate)
        } else {
          setIsPlaying(false)
        }
      }, 2000) // Change date every 2 seconds

      return () => clearInterval(interval)
    }
  }, [isPlaying, selectedDate, dates])

  return (
    <div className="bg-white/5 backdrop-blur-sm border border-white/20 rounded-xl p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-white/90">Time Controls</h3>
        <div className="flex items-center gap-3">
          <button
            onClick={handlePrevious}
            disabled={dates.indexOf(selectedDate) === 0}
            className="px-3 py-1 rounded bg-white/10 border border-white/20 hover:bg-white/15 disabled:opacity-30 disabled:cursor-not-allowed text-xs"
          >
            Prev
          </button>
          
          <button
            onClick={handlePlayPause}
            className="px-3 py-1 rounded bg-white/10 border border-white/20 hover:bg-white/15 text-xs"
          >
            {isPlaying ? 'Pause' : 'Play'}
          </button>
          
          <button
            onClick={handleNext}
            disabled={dates.indexOf(selectedDate) === dates.length - 1}
            className="px-3 py-1 rounded bg-white/10 border border-white/20 hover:bg-white/15 disabled:opacity-30 disabled:cursor-not-allowed text-xs"
          >
            Next
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between text-sm text-white/60">
          <span className="font-light">{formatDate(dates[0])}</span>
          <span className="font-light text-white/90">{formatDate(selectedDate)}</span>
          <span className="font-light">{formatDate(dates[dates.length - 1])}</span>
        </div>

        <div className="relative">
          <input
            type="range"
            min="0"
            max={dates.length - 1}
            value={dates.indexOf(selectedDate)}
            onChange={(e) => handleDateChange(dates[parseInt(e.target.value)])}
            className="w-full h-2 bg-zinc-700 rounded-lg appearance-none cursor-pointer slider"
            style={{
              background: `linear-gradient(to right, #22c55e 0%, #22c55e ${(dates.indexOf(selectedDate) / (dates.length - 1)) * 100}%, #3f3f46 ${(dates.indexOf(selectedDate) / (dates.length - 1)) * 100}%, #3f3f46 100%)`
            }}
          />
        </div>

        <div className="flex justify-between text-xs text-white/50">
          {dates.map((date, index) => (
            <div
              key={date}
              className={`cursor-pointer transition-all duration-300 ${
                date === selectedDate ? 'text-white/90 font-light' : 'text-white/50 hover:text-white/70'
              }`}
              onClick={() => handleDateChange(date)}
            >
              {new Date(date).getDate()}
            </div>
          ))}
        </div>
      </div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 p-3 bg-white/5 border border-white/10 rounded-xl h-40">
        <div className="text-xs text-white/80">Selected: {formatDate(selectedDate)}</div>
        <div className="grid grid-cols-3 gap-3 mt-3 text-center">
          <div>
            <div className="text-xs text-white/60">Window</div>
            <div className="text-lg text-white/90">12 mo</div>
          </div>
          <div>
            <div className="text-xs text-white/60">Frames</div>
            <div className="text-lg text-white/90">{dates.length}</div>
          </div>
          <div>
            <div className="text-xs text-white/60">Status</div>
            <div className="text-lg text-white/90">{isPlaying ? 'Playing' : 'Paused'}</div>
          </div>
        </div>
      </motion.div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #22c55e;
          cursor: pointer;
          border: 2px solid #ffffff;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }

        .slider::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #22c55e;
          cursor: pointer;
          border: 2px solid #ffffff;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }
      `}</style>
    </div>
  )
}
