'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  Search, Clock, Users, MapPin, Shield, Zap,
  BookOpen, Star, ChevronRight, Calendar,
  BatteryCharging, Wifi, Sun, Volume2, Sparkles
} from 'lucide-react'

export default function HomePage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [stats, setStats] = useState({
    available: 42,
    occupied: 28,
    reservations: 15
  })

  // Simulate live updates
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        available: Math.max(20, Math.min(80, prev.available + (Math.random() > 0.5 ? 1 : -1))),
        occupied: Math.max(10, Math.min(50, prev.occupied + (Math.random() > 0.5 ? 1 : -1)))
      }))
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const features = [
    {
      icon: <Clock className="w-5 h-5 sm:w-6 sm:h-6" />,
      title: 'Real-time Availability',
      desc: 'Live seat status updates every 30 seconds'
    },
    {
      icon: <Shield className="w-5 h-5 sm:w-6 sm:h-6" />,
      title: 'Secure Booking',
      desc: 'SSL encrypted payments & data protection'
    },
    {
      icon: <Zap className="w-5 h-5 sm:w-6 sm:h-6" />,
      title: 'Instant Confirmation',
      desc: 'Get booking confirmation within seconds'
    },
    {
      icon: <Users className="w-5 h-5 sm:w-6 sm:h-6" />,
      title: 'Group Booking',
      desc: 'Book multiple seats together'
    }
  ]

  const amenities = [
    { icon: <BatteryCharging />, name: 'Charging Ports', count: '120+' },
    { icon: <Wifi />, name: 'High-speed WiFi', count: '500 Mbps' },
    { icon: <Sun />, name: 'Natural Lighting', count: '60 seats' },
    { icon: <Volume2 />, name: 'Silent Zones', count: '4 areas' }
  ]

  const steps = [
    { number: '01', title: 'Browse Seats', desc: 'View available seats in real-time' },
    { number: '02', title: 'Select & Book', desc: 'Choose your seat and time slot' },
    { number: '03', title: 'Make Payment', desc: 'Secure payment via UPI/Cards' },
    { number: '04', title: 'Start Studying', desc: 'Show QR at entrance and enjoy' }
  ]

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchTerm.trim()) {
      alert(`Searching for: ${searchTerm}`)
      // In real app, redirect to search results
    }
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section - IMPROVED */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-purple-800 text-white overflow-hidden">
        {/* Animated background dots */}
        <div className="absolute inset-0 opacity-10">
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float ${3 + Math.random() * 4}s infinite ease-in-out`
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 py-16 sm:py-20 md:py-24 relative">
          <div className="max-w-6xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">Trusted by 5000+ Students</span>
            </div>

            <div className="text-center">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 leading-tight">
                Find Your Perfect
                <span className="block text-yellow-300 mt-2">Study Space</span>
              </h1>
              <p className="text-lg sm:text-xl md:text-2xl text-blue-100 mb-8 sm:mb-10 max-w-3xl mx-auto px-4">
                Book library seats online with real-time availability. No more wandering around for empty seats.
              </p>

              {/* IMPROVED Search Bar */}
              <div className="max-w-2xl mx-auto mb-10 sm:mb-12 px-4">
                <form onSubmit={handleSearch} className="relative">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 sm:w-6 sm:h-6" />
                    <input
                      type="text"
                      placeholder="Search by zone, amenities, or seat number..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-12 pr-32 sm:pl-14 sm:pr-36 py-3 sm:py-4 rounded-xl sm:rounded-2xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-3 focus:ring-blue-500 focus:border-transparent shadow-lg"
                    />
                    <button
                      type="submit"
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white px-4 sm:px-6 py-2 rounded-lg sm:rounded-xl hover:bg-blue-700 transition text-sm sm:text-base font-medium"
                    >
                      Search Seats
                    </button>
                  </div>
                  <p className="text-xs sm:text-sm text-blue-200 mt-3 text-center">
                    Try: "window seat", "silent zone", or "charging port"
                  </p>
                </form>
              </div>

              {/* Quick Stats - IMPROVED */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto px-4">
                <div className="bg-white/10 backdrop-blur-sm p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-white/20 hover:bg-white/15 transition">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2">{stats.available}</div>
                  <div className="text-blue-100 text-sm sm:text-base">Seats Available</div>
                  <div className="h-1 bg-green-400 rounded-full mt-2 w-3/4"></div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-white/20 hover:bg-white/15 transition">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2">{stats.occupied}</div>
                  <div className="text-blue-100 text-sm sm:text-base">Currently Occupied</div>
                  <div className="h-1 bg-red-400 rounded-full mt-2 w-2/3"></div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-white/20 hover:bg-white/15 transition">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2">{stats.reservations}</div>
                  <div className="text-blue-100 text-sm sm:text-base">Today's Reservations</div>
                  <div className="h-1 bg-yellow-400 rounded-full mt-2 w-1/2"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave Divider - IMPROVED */}
        <div className="absolute bottom-0 left-0 right-0 transform translate-y-1">
          <svg className="w-full h-16 sm:h-20 md:h-24" viewBox="0 0 1440 120" preserveAspectRatio="none">
            <path d="M0,0V120H1440V0C1440,0 1200,80 960,80C720,80 480,0 240,0C0,0 0,80 0,80Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* CTA Buttons - IMPROVED */}
      <div className="container mx-auto px-4 -mt-8 sm:-mt-10 md:-mt-12 relative z-10">
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
          <Link href="/layout-view" className="w-full sm:w-auto">
            <button className="w-full px-6 sm:px-8 py-3 sm:py-4 bg-white text-blue-600 font-bold rounded-xl sm:rounded-2xl shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2 group">
              <BookOpen className="w-5 h-5" />
              <span>Browse Library Layout</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </button>
          </Link>
          <Link href="/book" className="w-full sm:w-auto">
            <button className="w-full px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 font-bold rounded-xl sm:rounded-2xl shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all">
              Book Now - From ₹50/hour
            </button>
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Why Choose StudyNest?</h2>
            <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
              We provide the perfect environment for focused studying with modern amenities
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 sm:p-8 rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition hover:-translate-y-1">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mb-4 sm:mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm sm:text-base">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">How It Works</h2>
            <p className="text-gray-600 text-base sm:text-lg">Book your seat in 4 simple steps</p>
          </div>

          <div className="relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gray-200 -translate-y-1/2"></div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
              {steps.map((step, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl sm:text-2xl font-bold mx-auto mb-4 sm:mb-6 relative z-10 shadow-lg">
                    {step.number}
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3">{step.title}</h3>
                  <p className="text-gray-600 text-sm sm:text-base">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Premium Amenities</h2>
            <p className="text-gray-600 text-base sm:text-lg">Everything you need for productive studying</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {amenities.map((amenity, index) => (
              <div key={index} className="bg-white p-4 sm:p-6 rounded-xl shadow-md hover:shadow-lg transition hover:-translate-y-1">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-3 sm:mb-4">
                  {amenity.icon}
                </div>
                <h3 className="text-base sm:text-lg font-bold mb-1 sm:mb-2">{amenity.name}</h3>
                <p className="text-gray-500 text-sm sm:text-base">{amenity.count}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 sm:py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">Ready to Study Productively?</h2>
          <p className="text-gray-300 text-base sm:text-xl mb-8 sm:mb-10 max-w-2xl mx-auto">
            Join thousands of students who have found their perfect study spot
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Link href="/register">
              <button className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-white text-gray-900 font-bold rounded-xl sm:rounded-2xl hover:bg-gray-100 transition hover:scale-[1.02]">
                Create Free Account
              </button>
            </Link>
            <Link href="/layout-view">
              <button className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 border-2 border-white text-white font-bold rounded-xl sm:rounded-2xl hover:bg-white hover:text-gray-900 transition hover:scale-[1.02]">
                Browse Without Registration
              </button>
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 sm:mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8">
            <div>
              <div className="text-2xl sm:text-3xl font-bold mb-1 sm:mb-2">5,000+</div>
              <div className="text-gray-400 text-sm sm:text-base">Happy Students</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold mb-1 sm:mb-2">98%</div>
              <div className="text-gray-400 text-sm sm:text-base">Satisfaction Rate</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold mb-1 sm:mb-2">24/7</div>
              <div className="text-gray-400 text-sm sm:text-base">Customer Support</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold mb-1 sm:mb-2">4.9</div>
              <div className="text-gray-400 text-sm sm:text-base">
                <div className="flex justify-center gap-0.5">
                  {[1, 2, 3, 4, 5].map(i => (
                    <Star key={i} className="w-3 h-3 sm:w-4 sm:h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                Google Reviews
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Add CSS for animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-10px) translateX(5px); }
        }
      `}</style>
    </div>
  )
}