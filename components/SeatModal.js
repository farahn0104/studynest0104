'use client'

import { 
  X, 
  BatteryCharging, 
  Wifi, 
  Sun, 
  VolumeX, 
  Users, 
  Zap,
  Clock,
  IndianRupee,
  Lock,
  AlertCircle
} from 'lucide-react'
import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'

const amenityDetails = {
  charging: { icon: <BatteryCharging />, label: 'Charging Port', desc: 'USB & Type-C ports available' },
  wifi: { icon: <Wifi />, label: 'High-speed WiFi', desc: '100 Mbps unlimited' },
  window: { icon: <Sun />, label: 'Window View', desc: 'Natural lighting' },
  silent: { icon: <VolumeX />, label: 'Silent Zone', desc: 'No disturbance area' },
  group: { icon: <Users />, label: 'Group Study', desc: '4+ people capacity' },
  ac: { icon: <Zap />, label: 'AC Area', desc: 'Temperature controlled' },
}

const timeSlots = [
  { id: 1, label: '9 AM - 12 PM', hours: 3 },
  { id: 2, label: '12 PM - 3 PM', hours: 3 },
  { id: 3, label: '3 PM - 6 PM', hours: 3 },
  { id: 4, label: '6 PM - 9 PM', hours: 3 },
  { id: 5, label: 'Full Day (9 AM - 9 PM)', hours: 12 },
]

export default function SeatModal({ seat, onClose, onBook }) {
  const router = useRouter()
  const modalRef = useRef()
  const [selectedSlot, setSelectedSlot] = useState(timeSlots[0])
  const [isReserving, setIsReserving] = useState(false)
  const [reserveTimer, setReserveTimer] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  
  const totalPrice = seat.price * selectedSlot.hours

  // Prevent background scrolling and clicking
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        // Don't close on outside click - only close via X button
      }
    }
    
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.body.style.overflow = 'unset'
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  // Reserve timer
  useEffect(() => {
    let interval
    if (isReserving && reserveTimer > 0) {
      interval = setInterval(() => {
        setReserveTimer((prev) => {
          if (prev <= 1) {
            clearInterval(interval)
            setIsReserving(false)
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isReserving, reserveTimer])

  const handleReserveClick = () => {
    if (isReserving) {
      // Already reserved
      return
    }
    
    setIsReserving(true)
    setReserveTimer(900) // 15 minutes = 900 seconds
    
    // Simulate API call
    setTimeout(() => {
      alert(`Seat ${seat.id} reserved for 15 minutes!`)
    }, 500)
  }

  const handleProceedBooking = () => {
    setIsLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      onClose()
      router.push('/book')
    }, 1000)
  }

  const handleClose = () => {
    if (isReserving) {
      if (window.confirm('You have an active reservation. Are you sure you want to close?')) {
        setIsReserving(false)
        setReserveTimer(0)
        onClose()
      }
    } else {
      onClose()
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4">
      <div 
        ref={modalRef}
        className="bg-white rounded-xl sm:rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto mx-2 shadow-2xl"
      >
        {/* Header */}
        <div className="sticky top-0 bg-white z-10 flex justify-between items-center p-4 sm:p-6 border-b">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
              Seat {seat.row}{seat.number}
            </h2>
            <p className="text-sm sm:text-base text-gray-600">Select your time slot and proceed</p>
          </div>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-gray-100 rounded-full transition"
            aria-label="Close modal"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        <div className="p-4 sm:p-6">
          {/* Seat Image/Preview */}
          <div className="mb-4 sm:mb-6">
            <div className="w-full h-40 sm:h-48 bg-gradient-to-r from-blue-100 to-purple-100 rounded-xl flex items-center justify-center relative overflow-hidden">
              {/* Seat status badge */}
              <div className="absolute top-4 left-4 z-10">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${seat.status === 'available' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                  {seat.status === 'available' ? 'Available' : 'Reserved'}
                </span>
              </div>
              
              <div className={`w-24 h-24 sm:w-32 sm:h-32 rounded-xl ${seat.status === 'available' ? 'bg-green-500' : 'bg-yellow-500'} flex items-center justify-center shadow-lg`}>
                <span className="text-white text-2xl sm:text-4xl font-bold">{seat.row}{seat.number}</span>
              </div>
              
              {/* Price overlay */}
              <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-2 rounded-lg">
                <span className="text-sm">₹{seat.price}/hour</span>
              </div>
            </div>
          </div>

          {/* Reservation Timer */}
          {isReserving && (
            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="font-semibold text-blue-800">Reserved for you</p>
                    <p className="text-sm text-blue-600">Time remaining: {formatTime(reserveTimer)}</p>
                  </div>
                </div>
                <div className="text-2xl font-bold text-blue-700">{formatTime(reserveTimer)}</div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {/* Left Column - Amenities */}
            <div>
              <h3 className="text-lg sm:text-xl font-semibold mb-4 flex items-center gap-2">
                <Zap className="w-4 h-4 sm:w-5 sm:h-5" />
                Amenities Included
              </h3>
              
              <div className="space-y-3">
                {seat.amenities.map((amenity, idx) => {
                  const detail = amenityDetails[amenity]
                  return detail ? (
                    <div key={idx} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                      <div className="p-1.5 sm:p-2 bg-blue-100 rounded-lg text-blue-600">
                        {detail.icon}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm sm:text-base">{detail.label}</p>
                        <p className="text-xs sm:text-sm text-gray-500">{detail.desc}</p>
                      </div>
                    </div>
                  ) : null
                })}
              </div>

              {/* Price Display */}
              <div className="mt-6 p-3 sm:p-4 bg-gradient-to-r from-green-50 to-emerald-100 rounded-xl border border-green-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <IndianRupee className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span className="text-sm sm:text-lg font-medium">Hourly Rate:</span>
                  </div>
                  <span className="text-xl sm:text-2xl font-bold">₹{seat.price}/hour</span>
                </div>
                <p className="text-xs sm:text-sm text-green-700 mt-2">
                  * Additional charges may apply for premium amenities
                </p>
              </div>
            </div>

            {/* Right Column - Booking Options */}
            <div>
              <h3 className="text-lg sm:text-xl font-semibold mb-4 flex items-center gap-2">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
                Select Time Slot
              </h3>

              {/* Time Slots */}
              <div className="space-y-3 mb-6">
                {timeSlots.map((slot) => (
                  <button
                    key={slot.id}
                    onClick={() => setSelectedSlot(slot)}
                    disabled={isReserving}
                    className={`w-full p-3 sm:p-4 rounded-xl border-2 text-left transition ${selectedSlot.id === slot.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-blue-300'} ${isReserving ? 'opacity-75 cursor-not-allowed' : ''}`}
                  >
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
                      <span className="font-medium text-sm sm:text-base mb-1 sm:mb-0">{slot.label}</span>
                      <span className="text-blue-600 font-semibold text-sm sm:text-base">
                        ₹{seat.price * slot.hours}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-500 mt-1">
                      {slot.hours} hours • {slot.hours * 60} minutes
                    </p>
                  </button>
                ))}
              </div>

              {/* Total Price */}
              <div className="p-3 sm:p-4 bg-gray-900 text-white rounded-xl mb-6">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
                  <div className="mb-3 sm:mb-0">
                    <p className="text-gray-300 text-sm sm:text-base">Total Amount</p>
                    <p className="text-2xl sm:text-3xl font-bold">₹{totalPrice}</p>
                    <p className="text-xs sm:text-sm text-gray-400">
                      For {selectedSlot.hours} hours at ₹{seat.price}/hour
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className={`text-sm sm:text-base ${seat.status === 'available' ? 'text-green-400' : 'text-yellow-400'}`}>
                      {seat.status === 'available' ? '✓ Available Now' : '⚠ Temporarily Reserved'}
                    </p>
                    <p className="text-xs sm:text-sm">Book before 10 PM today</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <button
                  onClick={handleProceedBooking}
                  disabled={isLoading || isReserving}
                  className="w-full py-3 sm:py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Processing...
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      Proceed to Booking
                    </>
                  )}
                </button>
                
                <button 
                  onClick={handleReserveClick}
                  disabled={isReserving}
                  className={`w-full py-2.5 sm:py-3 border-2 rounded-xl font-semibold transition text-sm sm:text-base flex items-center justify-center gap-2 ${isReserving ? 'border-green-600 text-green-600 bg-green-50' : 'border-blue-600 text-blue-600 hover:bg-blue-50'}`}
                >
                  {isReserving ? (
                    <>
                      <Clock className="w-4 h-4 animate-pulse" />
                      Reserved ({formatTime(reserveTimer)})
                    </>
                  ) : (
                    'Reserve for 15 mins (Free)'
                  )}
                </button>
                
                <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-yellow-800 font-medium">Registration Required</p>
                      <p className="text-xs text-yellow-700">
                        You'll need to register/login to complete the booking
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-white border-t p-4">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
            <div className="text-xs sm:text-sm text-gray-600">
              Need help? <a href="#" className="text-blue-600 hover:underline">Contact Support</a>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleClose}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm"
              >
                Cancel
              </button>
              <button
                onClick={() => window.open(`/seat/${seat.id}`, '_blank')}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 text-sm"
              >
                View Details
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}