'use client'

import { useState } from 'react'
import { 
  Calendar, Clock, Users, MapPin, CheckCircle, 
  ArrowLeft, CreditCard, Shield, BookOpen 
} from 'lucide-react'
import Link from 'next/link'
import { formatPrice, generateBookingId } from '@/lib/utils'
import { ButtonLoader } from '@/components/Loader'

export default function BookPage() {
  const [step, setStep] = useState(1)
  const [bookingData, setBookingData] = useState({
    seats: [],
    timeSlot: null,
    date: new Date().toISOString().split('T')[0],
    amenities: [],
    totalAmount: 0,
    userType: 'guest',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [bookingComplete, setBookingComplete] = useState(false)
  const [bookingId, setBookingId] = useState('')

  // Mock seat selection
  const handleSeatSelect = (seat) => {
    setBookingData(prev => ({
      ...prev,
      seats: [...prev.seats, seat],
      totalAmount: prev.totalAmount + (seat.price * 3), // 3 hours default
    }))
  }

  const handleTimeSlotSelect = (slot) => {
    setBookingData(prev => ({
      ...prev,
      timeSlot: slot,
      totalAmount: prev.seats.reduce((sum, seat) => sum + (seat.price * slot.hours), 0),
    }))
  }

  const handleProceed = () => {
    if (step === 3) {
      setIsLoading(true)
      // Simulate API call
      setTimeout(() => {
        const newBookingId = generateBookingId()
        setBookingId(newBookingId)
        setBookingComplete(true)
        setIsLoading(false)
        setStep(4)
      }, 2000)
    } else {
      setStep(prev => prev + 1)
    }
  }

  const steps = [
    { number: 1, title: 'Select Seats', icon: <Users /> },
    { number: 2, title: 'Choose Time', icon: <Clock /> },
    { number: 3, title: 'Review & Pay', icon: <CreditCard /> },
    { number: 4, title: 'Confirmation', icon: <CheckCircle /> },
  ]

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          {steps.map((s) => (
            <div key={s.number} className="flex flex-col items-center">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${step >= s.number ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
                {s.icon}
              </div>
              <span className="mt-2 text-sm font-medium">{s.title}</span>
            </div>
          ))}
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-blue-600 transition-all duration-300"
            style={{ width: `${((step - 1) / 3) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Step 1: Seat Selection */}
      {step === 1 && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold">Select Your Seats</h2>
              <p className="text-gray-600">Choose from available seats in different zones</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Selected</p>
              <p className="text-2xl font-bold">{bookingData.seats.length} seats</p>
            </div>
          </div>

          {/* Mock Seat Grid */}
          <div className="grid grid-cols-4 md:grid-cols-8 gap-4 mb-6">
            {['A1', 'A2', 'A3', 'A4', 'B1', 'B2', 'B3', 'B4'].map((seat) => (
              <button
                key={seat}
                onClick={() => handleSeatSelect({ id: seat, price: 50 + Math.random() * 50 })}
                className={`p-4 rounded-xl ${bookingData.seats.some(s => s.id === seat) ? 'bg-blue-600 text-white' : 'bg-gray-100 hover:bg-gray-200'}`}
              >
                <div className="font-bold text-center">{seat}</div>
                <div className="text-sm mt-1">₹{Math.floor(50 + Math.random() * 50)}/hr</div>
              </button>
            ))}
          </div>

          <div className="flex justify-between items-center mt-8">
            <Link href="/layout-view" className="flex items-center gap-2 text-blue-600">
              <ArrowLeft className="w-4 h-4" />
              Back to Layout View
            </Link>
            <button
              onClick={() => setStep(2)}
              disabled={bookingData.seats.length === 0}
              className="px-6 py-3 bg-blue-600 text-white rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue ({bookingData.seats.length} seats selected)
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Time Selection */}
      {step === 2 && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-2">Select Date & Time</h2>
          <p className="text-gray-600 mb-6">Choose when you want to study</p>

          {/* Date Picker */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-5 h-5" />
              <h3 className="text-lg font-semibold">Select Date</h3>
            </div>
            <input
              type="date"
              value={bookingData.date}
              onChange={(e) => setBookingData({...bookingData, date: e.target.value})}
              className="w-full p-3 border rounded-xl"
              min={new Date().toISOString().split('T')[0]}
            />
          </div>

          {/* Time Slots */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5" />
              <h3 className="text-lg font-semibold">Select Time Slot</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { label: 'Morning (9AM-12PM)', hours: 3 },
                { label: 'Afternoon (12PM-3PM)', hours: 3 },
                { label: 'Evening (3PM-6PM)', hours: 3 },
                { label: 'Night (6PM-9PM)', hours: 3 },
                { label: 'Full Day (9AM-9PM)', hours: 12 },
              ].map((slot, idx) => (
                <button
                  key={idx}
                  onClick={() => handleTimeSlotSelect(slot)}
                  className={`p-4 rounded-xl border-2 text-left ${bookingData.timeSlot?.label === slot.label ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-blue-300'}`}
                >
                  <div className="font-medium">{slot.label}</div>
                  <div className="text-sm text-gray-500 mt-1">
                    {slot.hours} hours • {formatPrice(bookingData.seats.reduce((sum, seat) => sum + (seat.price * slot.hours), 0))}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-between">
            <button
              onClick={() => setStep(1)}
              className="px-6 py-3 border-2 border-gray-300 rounded-xl"
            >
              Back
            </button>
            <button
              onClick={() => setStep(3)}
              disabled={!bookingData.timeSlot}
              className="px-6 py-3 bg-blue-600 text-white rounded-xl disabled:opacity-50"
            >
              Review Booking
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Review & Payment */}
      {step === 3 && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-2">Review Your Booking</h2>
          <p className="text-gray-600 mb-6">Confirm details and proceed to payment</p>

          {/* Booking Summary */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="md:col-span-2">
              <div className="bg-gray-50 p-6 rounded-xl mb-4">
                <h3 className="font-semibold mb-3">Booking Details</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Seats:</span>
                    <span className="font-medium">
                      {bookingData.seats.map(s => s.id).join(', ')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date:</span>
                    <span className="font-medium">
                      {new Date(bookingData.date).toLocaleDateString('en-IN', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Time Slot:</span>
                    <span className="font-medium">{bookingData.timeSlot?.label}</span>
                  </div>
                </div>
              </div>

              {/* Payment Notice */}
              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-yellow-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-yellow-800">Registration Required</p>
                    <p className="text-yellow-700 text-sm">
                      You'll need to register/login to complete the payment. This is a one-time process.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Price Summary */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl">
              <h3 className="font-semibold mb-4">Price Summary</h3>
              <div className="space-y-3">
                {bookingData.seats.map((seat, idx) => (
                  <div key={idx} className="flex justify-between">
                    <span>Seat {seat.id}</span>
                    <span>{formatPrice(seat.price * bookingData.timeSlot?.hours)}</span>
                  </div>
                ))}
                <div className="border-t pt-3">
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total Amount</span>
                    <span>{formatPrice(bookingData.totalAmount)}</span>
                  </div>
                </div>
              </div>

              {/* Guest/Register Notice */}
              <div className="mt-6 p-4 bg-white rounded-lg border">
                <p className="text-sm text-gray-600 mb-2">
                  {bookingData.userType === 'guest' 
                    ? 'You are booking as a guest. Registration will be required for payment.'
                    : 'You are logged in as a registered user.'}
                </p>
                {bookingData.userType === 'guest' && (
                  <button className="w-full py-2 bg-blue-600 text-white rounded-lg text-sm">
                    Register Now
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="flex justify-between">
            <button
              onClick={() => setStep(2)}
              className="px-6 py-3 border-2 border-gray-300 rounded-xl"
            >
              Back
            </button>
            <button
              onClick={handleProceed}
              disabled={isLoading}
              className="px-8 py-3 bg-green-600 text-white rounded-xl flex items-center gap-2"
            >
              {isLoading ? <ButtonLoader text="Processing..." /> : (
                <>
                  <CreditCard className="w-5 h-5" />
                  Proceed to Payment
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Confirmation */}
      {step === 4 && bookingComplete && (
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          
          <h2 className="text-3xl font-bold mb-2">Booking Confirmed!</h2>
          <p className="text-gray-600 mb-6">
            Your seat has been successfully booked. Details have been sent to your email.
          </p>

          <div className="max-w-md mx-auto bg-gray-50 p-6 rounded-xl mb-8">
            <div className="text-center mb-6">
              <div className="inline-block p-4 bg-white rounded-lg">
                {/* QR Code */}
                <div className="grid grid-cols-8 gap-0.5 bg-black p-2 rounded">
                  {Array.from({ length: 64 }).map((_, i) => (
                    <div 
                      key={i} 
                      className={`w-4 h-4 ${Math.random() > 0.5 ? 'bg-white' : 'bg-black'}`}
                    />
                  ))}
                </div>
              </div>
              <p className="text-sm text-gray-500 mt-2">Show this QR at library entrance</p>
            </div>

            <div className="space-y-3 text-left">
              <div className="flex justify-between">
                <span className="text-gray-600">Booking ID:</span>
                <span className="font-mono font-bold">{bookingId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Date:</span>
                <span>{bookingData.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Time Slot:</span>
                <span>{bookingData.timeSlot?.label}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Total Amount:</span>
                <span className="font-bold">{formatPrice(bookingData.totalAmount)}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-blue-600 text-white rounded-xl">
              Download Ticket PDF
            </button>
            <Link href="/profile">
              <button className="px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-xl">
                View in My Bookings
              </button>
            </Link>
            <Link href="/">
              <button className="px-6 py-3 border-2 border-gray-300 rounded-xl">
                Back to Home
              </button>
            </Link>
          </div>

          <div className="mt-8 p-4 bg-blue-50 rounded-xl">
            <div className="flex items-center justify-center gap-2">
              <MapPin className="w-5 h-5 text-blue-600" />
              <p className="text-blue-700">
                Library Location: Central Library, 123 Knowledge Street
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}