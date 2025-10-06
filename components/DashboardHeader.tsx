'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

export default function DashboardHeader() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-zinc-950/80 backdrop-blur-md border-b border-white/10"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="group flex items-center gap-3 transition-all duration-300 hover:scale-105">
              <div>
                <span className="text-xl font-semibold text-white/95">BloomWatch</span>
                <p className="text-xs text-white/60">Vegetation Monitoring</p>
              </div>
            </Link>
            
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/dashboard" className="text-white/70 hover:text-white/90 transition-all duration-300 text-sm font-medium">
                Dashboard
              </Link>
              <Link href="/" className="text-white/70 hover:text-white/90 transition-all duration-300 text-sm font-medium">
                Home
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 text-sm">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-white/70">Live Data</span>
            </div>
            
            <button className="p-2 rounded-lg bg-white/5 backdrop-blur-sm border border-white/20 hover:bg-white/10 hover:border-white/30 transition-all duration-300">
              <span className="text-xs text-white/70">Settings</span>
            </button>
          </div>
        </div>
      </div>
    </motion.header>
  )
}
