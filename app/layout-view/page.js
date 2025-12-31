'use client'

import { useState, useEffect } from 'react'
import SeatMap from '@/components/SeatMap'
import { MapPin, Users, Clock, RefreshCw, Eye, Grid, List, AlertCircle, Info } from 'lucide-react'

export default function LayoutViewPage() {
  const [lastUpdated, setLastUpdated] = useState(new Date())
  const [viewMode, setViewMode] = useState('grid')
  const [autoRefresh, setAutoRefresh] = useState(true)
  const [stats, setStats] = useState({
    available: 42,
    occupied: 28,
    reserved: 15,
    total: 150
  })

  // Auto-refresh simulation
  useEffect(() => {
    if (!autoRefresh) return

    const interval = setInterval(() => {
      setLastUpdated(new Date())
      setStats(prev => ({
        ...prev,
        available: Math.max(20, Math.min(prev.total - 30, prev.available + (Math.random() > 0.5 ? 1 : -1))),
        occupied: Math.max(10, Math.min(50, prev.occupied + (Math.random() > 0.5 ? 1 : -1)))
      }))
    }, 10000)

    return () => clearInterval(interval)
  }, [autoRefresh])

  const handleManualRefresh = () => {
    setLastUpdated(new Date())
    setStats(prev => ({
      ...prev,
      available: Math.max(20, Math.min(prev.total - 30, prev.available + (Math.random() > 0.5 ? 2 : -2)))
    }))
  }

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-4">
      {/* Page Header */}
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2">
          Library Layout & Seat Map
        </h1>
        <p className="text-gray-600 text-sm sm:text-base">
          Real-time seat availability. Click on any available seat to book.
        </p>

        {/* Controls Bar */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-4 sm:mt-6">
          {/* Stats Cards */}
          <div className="flex flex-wrap gap-2 sm:gap-3 flex-1">
            <div className="flex items-center gap-2 bg-white px-3 sm:px-4 py-2 rounded-lg shadow-sm flex-1 min-w-[120px]">
              <Users className="w-4 h-4 text-green-500" />
              <div>
                <span className="font-semibold text-sm sm:text-base">{stats.available}</span>
                <span className="text-gray-600 text-xs sm:text-sm ml-2">Available</span>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-white px-3 sm:px-4 py-2 rounded-lg shadow-sm flex-1 min-w-[120px]">
              <Clock className="w-4 h-4 text-yellow-500" />
              <div>
                <span className="font-semibold text-sm sm:text-base">{stats.reserved}</span>
                <span className="text-gray-600 text-xs sm:text-sm ml-2">Reserved</span>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-white px-3 sm:px-4 py-2 rounded-lg shadow-sm flex-1 min-w-[120px]">
              <MapPin className="w-4 h-4 text-blue-500" />
              <div>
                <span className="font-semibold text-sm sm:text-base">Floor 1</span>
                <span className="text-gray-600 text-xs sm:text-sm ml-2">Main Area</span>
              </div>
            </div>
          </div>

          {/* View Controls */}
          <div className="flex gap-2 sm:gap-3">
            <button
              onClick={handleManualRefresh}
              className="px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2 text-sm"
            >
              <RefreshCw className="w-4 h-4" />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <div className="flex border rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 sm:px-4 py-2 ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'}`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`px-3 sm:px-4 py-2 ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700'}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Auto Refresh Toggle */}
        <div className="mt-3 flex items-center gap-2">
          <div className="flex items-center">
            <input
              type="checkbox"
              id="auto-refresh"
              checked={autoRefresh}
              onChange={(e) => setAutoRefresh(e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded"
            />
            <label htmlFor="auto-refresh" className="ml-2 text-sm text-gray-600">
              Auto-refresh every 10 seconds
            </label>
          </div>
          <span className="text-xs text-gray-500 ml-auto">
            Last updated: {formatTime(lastUpdated)}
          </span>
        </div>
      </div>

      {/* Info Banner */}
      <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
        <div className="flex items-start gap-2">
          <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-blue-800 font-medium">
              Click on any available seat to view details and book
            </p>
            <p className="text-xs text-blue-700 mt-1">
              Green seats are available, red are booked, yellow are temporarily reserved
            </p>
          </div>
        </div>
      </div>

      {/* Main Seat Map */}
      <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg p-3 sm:p-4 md:p-6">
        <SeatMap />
      </div>

      {/* Library Zones Info */}
      <div className="mt-8 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        <div className="bg-white p-4 sm:p-6 rounded-xl shadow-md hover:shadow-lg transition">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
            <h3 className="text-lg sm:text-xl font-semibold">Silent Zone</h3>
          </div>
          <p className="text-gray-600 text-sm sm:text-base mb-3 sm:mb-4">
            Absolute silence area. No group discussions allowed. Perfect for focused studying.
          </p>
          <div className="text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <Volume className="w-4 h-4" />
              <span>No talking zone</span>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>Seats: A1-A12, B1-B12</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 sm:p-6 rounded-xl shadow-md hover:shadow-lg transition">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <h3 className="text-lg sm:text-xl font-semibold">Group Study Area</h3>
          </div>
          <p className="text-gray-600 text-sm sm:text-base mb-3 sm:mb-4">
            Collaborative space with whiteboards and charging ports. Great for group projects and discussions.
          </p>
          <div className="text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span>Up to 6 people</span>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>Seats: C1-C20</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 sm:p-6 rounded-xl shadow-md hover:shadow-lg transition">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <h3 className="text-lg sm:text-xl font-semibold">Premium Lounge</h3>
          </div>
          <p className="text-gray-600 text-sm sm:text-base mb-3 sm:mb-4">
            AC area with ergonomic chairs and personal lamps. Premium amenities for comfortable studying.
          </p>
          <div className="text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4" />
              <span>AC + Personal Lamp</span>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>Seats: D1-D15</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tips Section */}
      <div className="mt-8 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
        <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-blue-600" />
          Tips for Better Booking
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="flex items-start gap-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5"></div>
            <p className="text-sm text-gray-700">Book during off-peak hours (1-4 PM) for better availability</p>
          </div>
          <div className="flex items-start gap-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5"></div>
            <p className="text-sm text-gray-700">Use "Reserve for 15 mins" feature to hold your seat</p>
          </div>
          <div className="flex items-start gap-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5"></div>
            <p className="text-sm text-gray-700">Check amenities before booking for your specific needs</p>
          </div>
          <div className="flex items-start gap-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5"></div>
            <p className="text-sm text-gray-700">Create an account to save favorite seats and get discounts</p>
          </div>
        </div>
      </div>
    </div>
  )
}

// Add missing icons
const Volume = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
  </svg>
)

const Zap = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>
)