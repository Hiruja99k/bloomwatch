'use client'

import { useEffect } from 'react'
import Link from 'next/link'

export default function LandingPage() {
  useEffect(() => {
    // Mobile menu functionality
    const mobileMenuBtn = document.getElementById('mobileMenuBtn')
    const mobileMenu = document.getElementById('mobileMenu')
    const closeMobileMenu = document.getElementById('closeMobileMenu')

    const handleMobileMenuOpen = () => {
      mobileMenu?.classList.remove('hidden')
    }

    const handleMobileMenuClose = () => {
      mobileMenu?.classList.add('hidden')
    }

    mobileMenuBtn?.addEventListener('click', handleMobileMenuOpen)
    closeMobileMenu?.addEventListener('click', handleMobileMenuClose)

    // Close mobile menu when clicking on nav links
    document.querySelectorAll('#mobileMenu nav a').forEach(link => {
      link.addEventListener('click', handleMobileMenuClose)
    })

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault()
        const target = document.querySelector(this.getAttribute('href') || '')
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          })
        }
      })
    })

    return () => {
      mobileMenuBtn?.removeEventListener('click', handleMobileMenuOpen)
      closeMobileMenu?.removeEventListener('click', handleMobileMenuClose)
    }
  }, [])

  return (
    <div className="h-full bg-zinc-950 text-white">
      {/* Hero Section */}
      <section className="relative isolate min-h-screen flex flex-col">
        {/* Background image */}
        <div className="absolute inset-0 -z-10">
          <img 
            src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/8e20c91b-860e-4c2f-9c61-acca8fa7428f_3840w.jpg" 
            alt="" 
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/95 via-zinc-900/40 to-zinc-900/75"></div>
          <div className="absolute inset-0 border border-white/5 rounded-3xl"></div>
        </div>

        {/* Navigation */}
        <header className="w-full fade-in">
          <div className="flex gap-6 lg:px-8 max-w-7xl mr-auto ml-auto pt-6 pr-6 pb-6 pl-6 gap-x-6 gap-y-6 items-center justify-between">
            <div className="flex items-center gap-10">
              <Link href="/dashboard" className="flex items-center gap-1.5 transition hover:text-white/80 group text-sm font-medium font-mono">
                Dashboard
              </Link>
              <nav className="hidden md:flex items-center gap-8 text-sm font-medium font-mono">
                <a href="#places" className="flex items-center gap-1.5 transition hover:text-white/80 group">
                  Sacred Places
                </a>
                <a href="#notes" className="flex items-center gap-1.5 transition hover:text-white/80 group">
                  Whispered Notes
                </a>
                <a href="#community" className="flex items-center gap-1.5 transition hover:text-white/80 group">
                  Community
                </a>
              </nav>
            </div>

            <div className="flex items-center gap-4">
              {/* Divider line */}
              <div className="hidden md:block h-px bg-white/80 w-16"></div>
              {/* Notification bell */}
              <button className="hidden lg:flex items-center justify-center size-9 rounded-2xl border border-white/10 bg-white/5 backdrop-blur transition hover:bg-white/10 hover:border-white/20 group">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bell size-4 group-hover:scale-110 transition-transform">
                  <path d="M10.268 21a2 2 0 0 0 3.464 0"></path>
                  <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"></path>
                </svg>
              </button>

              {/* Dashboard button */}
              <Link href="/dashboard" className="hidden sm:inline-flex items-center justify-center transition hover:bg-white/10 hover:border-white/20 hover:scale-105 group text-sm font-normal bg-white/5 border-white/10 border rounded-full w-12 h-12 backdrop-blur">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-up-right size-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                  <path d="M7 7h10v10"></path>
                  <path d="M7 17 17 7"></path>
                </svg>
              </Link>

              {/* Mobile menu button */}
              <button id="mobileMenuBtn" className="md:hidden flex items-center justify-center size-9 rounded-2xl border border-white/10 bg-white/5 backdrop-blur transition hover:bg-white/10">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-menu size-4">
                  <path d="M4 12h16"></path>
                  <path d="M4 18h16"></path>
                  <path d="M4 6h16"></path>
                </svg>
              </button>
            </div>
          </div>
        </header>

        <div className="flex flex-1 flex-col lg:px-8 w-full max-w-7xl mr-auto ml-auto pr-6 pl-6 justify-center">
          <div className="max-w-2xl">
            <h1 className="leading-tight md:text-7xl lg:text-8xl fade-in fade-in-delay-2 text-5xl font-medium tracking-tight">
              Whispers of
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-zinc-200 to-zinc-400"> Tranquility</span>
            </h1>
            
            <div className="fade-in fade-in-delay-3">
              <p className="leading-relaxed md:text-lg text-lg font-light text-zinc-300 max-w-lg mt-16">
                Witness the bloom — where every petal tells a story and every season whispers secrets of life.
                <span className="text-zinc-400"> From the forests to the deserts, across rivers and mountains, every shift of light, every rustle of leaves, and every bloom of flowers traces the invisible rhythms of our living planet.</span>
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 fade-in fade-in-delay-4 mt-10 gap-x-4 gap-y-4">
              <Link href="/dashboard" className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-zinc-900 bg-white rounded-2xl transition hover:bg-zinc-100 hover:scale-105 shadow-lg">
                Explore Bloom Data
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Rest of the original content would go here - keeping it concise for now */}
      {/* Journeys, Places, Notes, Community sections... */}
      
      {/* Mobile Menu */}
      <div id="mobileMenu" className="hidden fixed inset-0 z-50 bg-zinc-900/95 backdrop-blur-lg lg:hidden">
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b border-zinc-800">
            <h2 className="text-xl font-medium text-white font-mono">BloomWatch</h2>
            <button id="closeMobileMenu" className="flex items-center justify-center size-9 rounded-2xl border border-zinc-700 bg-zinc-800/50 text-white">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x size-4">
                <path d="M18 6 6 18"></path>
                <path d="m6 6 12 12"></path>
              </svg>
            </button>
          </div>
          <nav className="flex-1 p-6">
            <ul className="space-y-6">
              <li><Link href="/dashboard" className="block text-lg text-zinc-300 hover:text-white transition font-mono">Dashboard</Link></li>
              <li><a href="#places" className="block text-lg text-zinc-300 hover:text-white transition font-mono">Sacred Places</a></li>
              <li><a href="#notes" className="block text-lg text-zinc-300 hover:text-white transition font-mono">Whispered Notes</a></li>
              <li><a href="#community" className="block text-lg text-zinc-300 hover:text-white transition font-mono">Community</a></li>
            </ul>
          </nav>
          <div className="p-6 border-t border-zinc-800">
            <Link href="/dashboard" className="flex items-center justify-center w-12 h-12 mx-auto rounded-full bg-white text-zinc-900 transition hover:bg-zinc-100 hover:scale-105">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-up-right size-5">
                <path d="M7 7h10v10"></path>
                <path d="M7 17 17 7"></path>
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
