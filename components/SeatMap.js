'use client'

import { useState, useEffect } from 'react'
import { 
  Zap, 
  Wifi, 
  Sun, 
  VolumeX, 
  Users, 
  BatteryCharging 
} from 'lucide-react'
import SeatModal from './SeatModal'

// Mock seat data - later replace with API
const initialSeats = [
  { id: 'A1', row: 'A', number: 1, status: 'available', amenities: ['charging', 'wifi', 'window'], price: 50 },
  { id: 'A2', row: 'A', number: 2, status: 'booked', amenities: ['charging', 'ac'], price: 60 },
  { id: 'A3', row: 'A', number: 3, status: 'available', amenities: ['wifi', 'silent'], price: 55 },
  { id: 'A4', row: 'A', number: 4, status: 'available', amenities: ['charging', 'window'], price: 65 },
  { id: 'A5', row: 'A', number: 5, status: 'reserved', amenities: ['wifi', 'ac'], price: 70 },
  { id: 'A6', row: 'A', number: 6, status: 'available', amenities: ['charging', 'silent'], price: 60 },
  { id: 'B1', row: 'B', number: 1, status: 'reserved', amenities: ['charging', 'group'], price: 75 },
  { id: 'B2', row: 'B', number: 2, status: 'permanent', amenities: [], price: 0 },
  { id: 'B3', row: 'B', number: 3, status: 'available', amenities: ['window', 'ac'], price: 70 },
  { id: 'B4', row: 'B', number: 4, status: 'booked', amenities: ['charging', 'wifi'], price: 65 },
  { id: 'B5', row: 'B', number: 5, status: 'available', amenities: ['silent', 'ac'], price: 60 },
  { id: 'B6', row: 'B', number: 6, status: 'available', amenities: ['charging', 'window'], price: 65 },
  { id: 'C1', row: 'C', number: 1, status: 'available', amenities: ['charging', 'wifi', 'ac'], price: 80 },
  { id: 'C2', row: 'C', number: 2, status: 'booked', amenities: ['charging', 'silent'], price: 70 },
  { id: 'C3', row: 'C', number: 3, status: 'available', amenities: ['window', 'group'], price: 75 },
  { id: 'C4', row: 'C', number: 4, status: 'permanent', amenities: [], price: 0 },
  { id: 'C5', row: 'C', number: 5, status: 'available', amenities: ['wifi', 'ac'], price: 70 },
  { id: 'C6', row: 'C', number: 6, status: 'reserved', amenities: ['charging', 'window', 'ac'], price: 85 },
  { id: 'D1', row: 'D', number: 1, status: 'available', amenities: ['charging', 'wifi', 'silent'], price: 75 },
  { id: 'D2', row: 'D', number: 2, status: 'available', amenities: ['window', 'ac'], price: 70 },
  { id: 'D3', row: 'D', number: 3, status: 'booked', amenities: ['charging', 'group'], price: 80 },
  { id: 'D4', row: 'D', number: 4, status: 'available', amenities: ['wifi', 'silent'], price: 65 },
  { id: 'D5', row: 'D', number: 5, status: 'permanent', amenities: [], price: 0 },
  { id: 'D6', row: 'D', number: 6, status: 'available', amenities: ['charging', 'ac', 'window'], price: 85 },
]

const amenityIcons = {
  charging: <BatteryCharging className="w-3 h-3 sm:w-4 sm:h-4" />,
  wifi: <Wifi className="w-3 h-3 sm:w-4 sm:h-4" />,
  window: <Sun className="w-3 h-3 sm:w-4 sm:h-4" />,
  silent: <VolumeX className="w-3 h-3 sm:w-4 sm:h-4" />,
  group: <Users className="w-3 h-3 sm:w-4 sm:h-4" />,
  ac: <Zap className="w-3 h-3 sm:w-4 sm:h-4" />,
}

export default function SeatMap() {
  const [seats, setSeats] = useState(initialSeats)
  const [selectedSeat, setSelectedSeat] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [filters, setFilters] = useState({
    charging: false,
    wifi: false,
    window: false,
    silent: false,
    group: false,
    ac: false,
  })

  // Color mapping for seat status
  const statusColors = {
    available: 'bg-green-500 hover:bg-green-600',
    booked: 'bg-red-500 cursor-not-allowed',
    reserved: 'bg-yellow-500 animate-pulse-slow',
    permanent: 'bg-gray-500 cursor-not-allowed',
  }

  // Responsive seat size based on screen
  const seatSize = {
    base: 'w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16',
    text: {
      row: 'text-xs',
      number: 'text-sm sm:text-base md:text-lg'
    }
  }

  const handleSeatClick = (seat) => {
    if (seat.status === 'available' || seat.status === 'reserved') {
      setSelectedSeat(seat)
      setShowModal(true)
    }
  }

  const filteredSeats = seats.filter(seat => {
    if (!Object.values(filters).some(v => v)) return true
    return Object.keys(filters).some(key => 
      filters[key] && seat.amenities.includes(key)
    )
  })

  // Reset all filters
  const resetFilters = () => {
    setFilters({
      charging: false,
      wifi: false,
      window: false,
      silent: false,
      group: false,
      ac: false,
    })
  }

  return (
    <div className="p-3 sm:p-4 md:p-6">
      {/* Filters Section */}
      <div className="mb-6 p-3 sm:p-4 bg-white rounded-xl shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <h3 className="text-base sm:text-lg font-semibold">Filter by Amenities:</h3>
          <button
            onClick={resetFilters}
            className="text-sm text-blue-600 hover:text-blue-800"
          >
            Reset Filters
          </button>
        </div>
        
        <div className="flex flex-wrap gap-2 sm:gap-3">
          {Object.entries(amenityIcons).map(([key, icon]) => (
            <button
              key={key}
              onClick={() => setFilters(prev => ({ ...prev, [key]: !prev[key] }))}
              className={`flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg border text-xs sm:text-sm ${filters[key] ? 'bg-blue-100 border-blue-500 text-blue-700' : 'bg-gray-100 border-gray-300 text-gray-700 hover:bg-gray-200'}`}
            >
              {icon}
              <span className="capitalize">{key}</span>
            </button>
          ))}
        </div>
        
        {Object.values(filters).some(v => v) && (
          <p className="mt-3 text-xs sm:text-sm text-gray-600">
            Showing {filteredSeats.length} of {seats.length} seats
          </p>
        )}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-3 sm:gap-4 mb-6">
        <div className="flex items-center">
          <div className="w-4 h-4 sm:w-6 sm:h-6 bg-green-500 rounded mr-1.5 sm:mr-2"></div>
          <span className="text-xs sm:text-sm">Available</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 sm:w-6 sm:h-6 bg-red-500 rounded mr-1.5 sm:mr-2"></div>
          <span className="text-xs sm:text-sm">Booked</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 sm:w-6 sm:h-6 bg-yellow-500 rounded mr-1.5 sm:mr-2"></div>
          <span className="text-xs sm:text-sm">Reserved</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 sm:w-6 sm:h-6 bg-gray-500 rounded mr-1.5 sm:mr-2"></div>
          <span className="text-xs sm:text-sm">Permanent</span>
        </div>
      </div>

      {/* Library Layout Grid */}
      <div className="bg-gradient-to-br from-blue-50 to-gray-100 p-4 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl shadow-xl relative overflow-hidden">
        
        {/* Bookshelf Decoration */}
        <div className="absolute bottom-0 left-0 right-0 h-16 sm:h-24 bg-gradient-to-t from-amber-800/20 to-transparent"></div>
        
        {/* Entrance Indicator */}
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 flex flex-col items-center">
          <div className="w-24 sm:w-32 h-1 bg-blue-400"></div>
          <span className="text-xs sm:text-sm text-gray-600 mt-1">Entrance</span>
        </div>
        
        {/* Seats Grid */}
        <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-12 gap-2 sm:gap-3 md:gap-4 relative z-10 mt-8 sm:mt-12">
          {filteredSeats.map((seat) => (
            <button
              key={seat.id}
              onClick={() => handleSeatClick(seat)}
              disabled={seat.status === 'booked' || seat.status === 'permanent'}
              className={`${seatSize.base} rounded-lg sm:rounded-xl shadow-md transition-all duration-200 ${statusColors[seat.status]} ${(seat.status === 'available' || seat.status === 'reserved') ? 'cursor-pointer hover:scale-105 active:scale-95' : 'cursor-not-allowed'}`}
              aria-label={`Seat ${seat.row}${seat.number} - ${seat.status}`}
            >
              <div className="text-white font-bold text-center">
                <div className={`${seatSize.text.row}`}>{seat.row}</div>
                <div className={`${seatSize.text.number}`}>{seat.number}</div>
              </div>
              
              {/* Amenity Indicators */}
              <div className="flex justify-center mt-0.5 sm:mt-1">
                {seat.amenities.slice(0, 2).map((amenity, idx) => (
                  <div key={idx} className="w-1 h-1 sm:w-1.5 sm:h-1.5 bg-white rounded-full mx-0.5"></div>
                ))}
                {seat.amenities.length > 2 && (
                  <span className="text-white text-[8px] sm:text-xs">+{seat.amenities.length - 2}</span>
                )}
              </div>
              
              {/* Price Indicator */}
              {seat.price > 0 && seat.status !== 'permanent' && (
                <div className="absolute -top-1 -right-1 bg-blue-600 text-white text-[8px] sm:text-xs px-1 py-0.5 rounded-full">
                  ₹{seat.price}
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Library Zones */}
        <div className="mt-6 sm:mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          <div className="text-center p-2 sm:p-3 bg-white/80 backdrop-blur-sm rounded-lg">
            <div className="w-full h-1 bg-purple-500 mx-auto mb-1.5 sm:mb-2"></div>
            <span className="text-xs sm:text-sm font-medium">Silent Zone</span>
            <p className="text-[10px] sm:text-xs text-gray-600">A Row</p>
          </div>
          <div className="text-center p-2 sm:p-3 bg-white/80 backdrop-blur-sm rounded-lg">
            <div className="w-full h-1 bg-green-500 mx-auto mb-1.5 sm:mb-2"></div>
            <span className="text-xs sm:text-sm font-medium">Group Area</span>
            <p className="text-[10px] sm:text-xs text-gray-600">B Row</p>
          </div>
          <div className="text-center p-2 sm:p-3 bg-white/80 backdrop-blur-sm rounded-lg">
            <div className="w-full h-1 bg-blue-500 mx-auto mb-1.5 sm:mb-2"></div>
            <span className="text-xs sm:text-sm font-medium">Premium</span>
            <p className="text-[10px] sm:text-xs text-gray-600">C Row</p>
          </div>
          <div className="text-center p-2 sm:p-3 bg-white/80 backdrop-blur-sm rounded-lg">
            <div className="w-full h-1 bg-gray-500 mx-auto mb-1.5 sm:mb-2"></div>
            <span className="text-xs sm:text-sm font-medium">General</span>
            <p className="text-[10px] sm:text-xs text-gray-600">D Row</p>
          </div>
        </div>

        {/* Info Text */}
        <div className="mt-4 p-3 bg-blue-50 rounded-lg">
          <p className="text-xs sm:text-sm text-blue-800 text-center">
            <span className="font-semibold">Tip:</span> Click on any available seat to view details and book
          </p>
        </div>
      </div>

      {/* Seat Modal */}
      {showModal && selectedSeat && (
        <SeatModal
          seat={selectedSeat}
          onClose={() => {
            setShowModal(false)
            setSelectedSeat(null)
          }}
          onBook={() => {
            // Handle booking logic
            alert(`Booking seat ${selectedSeat.id} for ₹${selectedSeat.price * 3}/3 hours`)
            setShowModal(false)
            setSelectedSeat(null)
          }}
        />
      )}
    </div>
  )
}