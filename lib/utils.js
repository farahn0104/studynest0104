// Format price with Indian Rupee symbol
export function formatPrice(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
  }).format(amount)
}

// Calculate total price based on hours and rate
export function calculateTotal(ratePerHour, hours) {
  return ratePerHour * hours
}

// Generate random booking ID
export function generateBookingId() {
  const prefix = 'BK'
  const timestamp = Date.now().toString().slice(-6)
  const random = Math.floor(1000 + Math.random() * 9000)
  return `${prefix}${timestamp}${random}`
}

// Format date for display
export function formatDate(date) {
  return new Date(date).toLocaleDateString('en-IN', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

// Check if seat is available for booking
export function isSeatAvailable(seat) {
  return seat.status === 'available' || seat.status === 'reserved'
}

// Calculate time remaining for reserved seat
export function getTimeRemaining(reservedUntil) {
  if (!reservedUntil) return null
  
  const now = new Date()
  const reservedTime = new Date(reservedUntil)
  const diffMs = reservedTime - now
  const diffMins = Math.floor(diffMs / 60000)
  
  if (diffMins <= 0) return 'Expired'
  return `${diffMins} minutes`
}

// Filter seats by amenities
export function filterSeatsByAmenities(seats, selectedAmenities) {
  if (!selectedAmenities.length) return seats
  
  return seats.filter(seat => {
    return selectedAmenities.every(amenity => 
      seat.amenities.includes(amenity)
    )
  })
}

// Generate QR code data URL (mock)
export function generateQRCodeData(text) {
  // In real app, use a QR code library
  return `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(text)}`
}

// Validate email
export function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

// Validate phone number (Indian)
export function isValidPhone(phone) {
  const re = /^[6-9]\d{9}$/
  return re.test(phone.replace(/\D/g, ''))
}