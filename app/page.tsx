'use client'

import { useEffect } from 'react'

export default function Home() {
  useEffect(() => {
    // Serve the HTML landing page directly
    window.location.href = '/index.html'
  }, [])

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-400 mx-auto mb-4"></div>
        <p className="text-zinc-400">Loading BloomWatch...</p>
      </div>
    </div>
  )
}
