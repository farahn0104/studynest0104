'use client'

import { useParams, useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import {
  ArrowLeft, MapPin, Clock, Users, BatteryCharging,
  Wifi, Sun, VolumeX, Zap, IndianRupee,
  Calendar, Star, Heart, Share2, AlertCircle,
  CheckCircle, BookOpen, Eye
} from 'lucide-react'

// Mock seat data - in real app, fetch from API
const mockSeat = {
  id: 'A3',
  row: 'A',
  number: 3,
  status: 'available',
  zone: 'silent',
  amenities: ['charging', 'wifi', 'silent', 'window'],
  price: 60,
  description: 'Window seat in silent zone with natural lighting and charging port',
  rating: 4.8,
  reviews: 42,
  location: 'First Floor, Near Window 5',
  recommendedFor: ['Individual Study', 'Exam Preparation', 'Reading'],
  restrictions: ['No talking', 'No group study', 'Phones on silent'],
  dimensions: 'Regular (60cm x 60cm)',
  popularTimes: ['9-11 AM', '3-5 PM', '7-9 PM'],
}

export default function SeatDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const [seat, setSeat] = useState(mockSeat)
  const [isFavorite, setIsFavorite] = useState(false)
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [selectedSlot, setSelectedSlot] = useState(null)

  const timeSlots = [
    { id: 1, label: '9 AM - 12 PM', hours: 3, available: true },
    { id: 2, label: '12 PM - 3 PM', hours: 3, available: false },
    { id: 3, label: '3 PM - 6 PM', hours: 3, available: true },
    { id: 4, label: '6 PM - 9 PM', hours: 3, available: true },
  ]

  const similarSeats = [
    { id: 'A4', zone: 'silent', price: 65, amenities: ['charging', 'silent'] },
    { id: 'B2', zone: 'group', price: 75, amenities: ['charging', 'group', 'ac'] },
    { id: 'C1', zone: 'premium', price: 90, amenities: ['charging', 'ac', 'window'] },
    { id: 'D3', zone: 'general', price: 50, amenities: ['wifi'] },
  ]

  const amenityDetails = {
    charging: { icon: <BatteryCharging />, label: 'Charging Port', color: 'green' },
    wifi: { icon: <Wifi />, label: 'High-speed WiFi', color: 'blue' },
    window: { icon: <Sun />, label: 'Window View', color: 'yellow' },
    silent: { icon: <VolumeX />, label: 'Silent Zone', color: 'purple' },
    ac: { icon: <Zap />, label: 'AC Area', color: 'cyan' },
  }

  useEffect(() => {
    // In real app, fetch seat data based on params.id
    console.log('Loading seat:', params.id)
  }, [params.id])

  const handleBookNow = () => {
    if (!selectedSlot) {
      alert('Please select a time slot first')
      return
    }
    router.push(`/book?seat=${seat.id}&date=${selectedDate}&slot=${selectedSlot.id}`)
  }

  const handleAddToFavorites = () => {
    setIsFavorite(!isFavorite)
    // In real app, call API to update favorites
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Seat ${seat.id} - StudyNest`,
          text: `Check out this great study seat at StudyNest!`,
          url: window.location.href,
        })
      } catch (error) {
        console.log('Error sharing:', error)
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href)
      alert('Link copied to clipboard!')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Back Button */}
      <div className="container mx-auto px-4 py-4">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-600 hover:text-blue-600"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Layout
        </button>
      </div>

      <div className="container mx-auto px-4 pb-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Seat Info */}
          <div className="lg:col-span-2">
            {/* Seat Header */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-3xl font-bold">Seat {seat.id}</h1>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${seat.status === 'available' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                      {seat.status === 'available' ? 'Available Now' : 'Reserved'}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-gray-600">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{seat.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span>{seat.rating} ({seat.reviews} reviews)</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={handleAddToFavorites}
                    className="p-2 hover:bg-gray-100 rounded-lg"
                    aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                  >
                    <Heart className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
                  </button>
                  <button
                    onClick={handleShare}
                    className="p-2 hover:bg-gray-100 rounded-lg"
                    aria-label="Share seat"
                  >
                    <Share2 className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
              </div>

              {/* Seat Description */}
              <p className="text-gray-700 mb-6">{seat.description}</p>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-blue-50 p-4 rounded-xl">
                  <div className="text-2xl font-bold text-blue-700 mb-1">₹{seat.price}</div>
                  <div className="text-sm text-blue-600">Per Hour</div>
                </div>
                <div className="bg-green-50 p-4 rounded-xl">
                  <div className="text-2xl font-bold text-green-700 mb-1">{seat.zone}</div>
                  <div className="text-sm text-green-600">Zone</div>
                </div>
                <div className="bg-purple-50 p-4 rounded-xl">
                  <div className="text-2xl font-bold text-purple-700 mb-1">{seat.dimensions}</div>
                  <div className="text-sm text-purple-600">Size</div>
                </div>
                <div className="bg-yellow-50 p-4 rounded-xl">
                  <div className="text-2xl font-bold text-yellow-700 mb-1">{seat.amenities.length}</div>
                  <div className="text-sm text-yellow-600">Amenities</div>
                </div>
              </div>

              {/* Amenities */}
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-4">Amenities</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {seat.amenities.map((amenity, index) => {
                    const detail = amenityDetails[amenity]
                    return detail ? (
                      <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                        <div className={`p-2 bg-${detail.color}-100 rounded-lg text-${detail.color}-600`}>
                          {detail.icon}
                        </div>
                        <span className="font-medium">{detail.label}</span>
                      </div>
                    ) : null
                  })}
                </div>
              </div>

              {/* Restrictions */}
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5" />
                  Important Notes
                </h3>
                <div className="bg-yellow-50 p-4 rounded-xl">
                  <ul className="space-y-2">
                    {seat.restrictions.map((restriction, index) => (
                      <li key={index} className="flex items-center gap-2 text-yellow-800">
                        <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full"></div>
                        {restriction}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Booking Section */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-6">Book This Seat</h2>

              {/* Date Selection */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Select Date
                </h3>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full p-3 border rounded-xl"
                />
              </div>

              {/* Time Slots */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Available Time Slots
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot.id}
                      onClick={() => setSelectedSlot(slot)}
                      disabled={!slot.available}
                      className={`p-4 rounded-xl border-2 text-left ${selectedSlot?.id === slot.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200'} ${!slot.available ? 'opacity-50 cursor-not-allowed' : 'hover:border-blue-300'}`}
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-medium">{slot.label}</span>
                        <span className="font-bold text-blue-600">₹{seat.price * slot.hours}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-500">{slot.hours} hours</span>
                        {slot.available ? (
                          <span className="text-sm text-green-600">Available</span>
                        ) : (
                          <span className="text-sm text-red-600">Booked</span>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-4">
                <button
                  onClick={handleBookNow}
                  disabled={!selectedSlot}
                  className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <BookOpen className="w-5 h-5" />
                  Book Now for ₹{selectedSlot ? seat.price * selectedSlot.hours : seat.price * 3}
                </button>

                <button className="w-full py-3 border-2 border-blue-600 text-blue-600 font-semibold rounded-xl hover:bg-blue-50">
                  Reserve for 15 Minutes (Free)
                </button>
              </div>

              {/* Booking Info */}
              <div className="mt-6 p-4 bg-gray-50 rounded-xl">
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  What's included in your booking:
                </h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Guaranteed seat for selected time slot</li>
                  <li>• Access to all listed amenities</li>
                  <li>• Free cancellation up to 1 hour before</li>
                  <li>• 24/7 customer support</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="lg:col-span-1">
            {/* Quick Info Card */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 sticky top-24">
              <h3 className="text-xl font-bold mb-4">At a Glance</h3>

              <div className="space-y-4">
                <div>
                  <div className="text-sm text-gray-500 mb-1">Best For</div>
                  <div className="flex flex-wrap gap-2">
                    {seat.recommendedFor.map((item, index) => (
                      <span key={index} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-sm text-gray-500 mb-1">Popular Times</div>
                  <div className="space-y-2">
                    {seat.popularTimes.map((time, index) => (
                      <div key={index} className="flex justify-between items-center">
                        <span>{time}</span>
                        <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-blue-500 rounded-full"
                            style={{ width: `${60 + index * 10}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-sm text-gray-500 mb-1">Zone Rules</div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm">
                      {seat.zone === 'silent' && 'Absolute silence required. No group discussions.'}
                      {seat.zone === 'group' && 'Collaborative study allowed. Moderate noise permitted.'}
                      {seat.zone === 'premium' && 'Premium amenities. AC and personal lighting.'}
                    </p>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="pt-4 border-t">
                  <button className="w-full mb-3 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 flex items-center justify-center gap-2">
                    <Eye className="w-5 h-5" />
                    View 360° Tour
                  </button>
                  <button className="w-full py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50">
                    Download Floor Plan
                  </button>
                </div>
              </div>
            </div>

            {/* Similar Seats */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold mb-4">Similar Seats</h3>
              <div className="space-y-4">
                {similarSeats.map((similarSeat) => (
                  <div key={similarSeat.id} className="p-4 border rounded-xl hover:border-blue-500 cursor-pointer">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-bold">Seat {similarSeat.id}</h4>
                        <span className="text-sm text-gray-500">{similarSeat.zone} Zone</span>
                      </div>
                      <span className="font-bold text-blue-600">₹{similarSeat.price}/hr</span>
                    </div>
                    <div className="flex gap-2 mb-3">
                      {similarSeat.amenities.slice(0, 3).map((amenity, index) => (
                        <span key={index} className="text-xs bg-gray-100 px-2 py-1 rounded">
                          {amenity}
                        </span>
                      ))}
                    </div>
                    <button className="w-full py-2 text-sm border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50">
                      View Details
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Need Help */}
            <div className="mt-6 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl border border-blue-200">
              <h4 className="font-bold mb-3 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-blue-600" />
                Need Help?
              </h4>
              <p className="text-sm text-gray-700 mb-4">
                Have questions about this seat or need assistance with booking?
              </p>
              <div className="space-y-3">
                <a href="/contact" className="block w-full py-2 bg-blue-600 text-white text-center rounded-lg hover:bg-blue-700">
                  Contact Support
                </a>
                <a href="/faq" className="block w-full py-2 border border-blue-600 text-blue-600 text-center rounded-lg hover:bg-blue-50">
                  View FAQs
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}