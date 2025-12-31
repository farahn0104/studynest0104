export const seatsData = [
  // Row A - Silent Zone
  { id: 'A1', row: 'A', number: 1, status: 'available', zone: 'silent', 
    amenities: ['charging', 'wifi', 'silent'], price: 60, 
    image: '/seats/window-seat.jpg' },
  { id: 'A2', row: 'A', number: 2, status: 'booked', zone: 'silent',
    amenities: ['charging', 'silent'], price: 55, 
    bookedBy: 'John Doe', until: '18:00' },
  { id: 'A3', row: 'A', number: 3, status: 'available', zone: 'silent',
    amenities: ['wifi', 'silent'], price: 50 },
  { id: 'A4', row: 'A', number: 4, status: 'reserved', zone: 'silent',
    amenities: ['charging', 'wifi', 'silent'], price: 60,
    reservedUntil: '15:30' },
  { id: 'A5', row: 'A', number: 5, status: 'permanent', zone: 'silent',
    amenities: [], price: 0, label: 'Library Staff' },

  // Row B - Group Study
  { id: 'B1', row: 'B', number: 1, status: 'available', zone: 'group',
    amenities: ['charging', 'wifi', 'group', 'ac'], price: 80,
    capacity: 4 },
  { id: 'B2', row: 'B', number: 2, status: 'booked', zone: 'group',
    amenities: ['charging', 'group'], price: 70,
    bookedBy: 'Study Group', until: '20:00' },
  { id: 'B3', row: 'B', number: 3, status: 'available', zone: 'group',
    amenities: ['wifi', 'group'], price: 75 },
  { id: 'B4', row: 'B', number: 4, status: 'available', zone: 'group',
    amenities: ['charging', 'ac', 'group'], price: 85 },

  // Row C - Premium Lounge
  { id: 'C1', row: 'C', number: 1, status: 'available', zone: 'premium',
    amenities: ['charging', 'wifi', 'ac', 'window', 'table-lamp'], price: 120 },
  { id: 'C2', row: 'C', number: 2, status: 'booked', zone: 'premium',
    amenities: ['charging', 'ac', 'window'], price: 110,
    bookedBy: 'VIP Member', until: '22:00' },
  { id: 'C3', row: 'C', number: 3, status: 'reserved', zone: 'premium',
    amenities: ['charging', 'wifi', 'ac'], price: 115,
    reservedUntil: '16:45' },
  { id: 'C4', row: 'C', number: 4, status: 'available', zone: 'premium',
    amenities: ['charging', 'ac', 'table-lamp'], price: 105 },

  // Row D - General
  { id: 'D1', row: 'D', number: 1, status: 'available', zone: 'general',
    amenities: ['wifi'], price: 40 },
  { id: 'D2', row: 'D', number: 2, status: 'available', zone: 'general',
    amenities: ['charging'], price: 45 },
  { id: 'D3', row: 'D', number: 3, status: 'available', zone: 'general',
    amenities: [], price: 35 },
  { id: 'D4', row: 'D', number: 4, status: 'permanent', zone: 'general',
    amenities: [], price: 0, label: 'Reference Desk' },
]

export const timeSlots = [
  { id: 1, label: 'Morning (9AM-12PM)', start: '09:00', end: '12:00', hours: 3 },
  { id: 2, label: 'Afternoon (12PM-3PM)', start: '12:00', end: '15:00', hours: 3 },
  { id: 3, label: 'Evening (3PM-6PM)', start: '15:00', end: '18:00', hours: 3 },
  { id: 4, label: 'Night (6PM-9PM)', start: '18:00', end: '21:00', hours: 3 },
  { id: 5, label: 'Full Day (9AM-9PM)', start: '09:00', end: '21:00', hours: 12 },
]

export const amenitiesList = [
  { id: 'charging', name: 'Charging Port', icon: 'BatteryCharging', color: 'green' },
  { id: 'wifi', name: 'High-speed WiFi', icon: 'Wifi', color: 'blue' },
  { id: 'ac', name: 'Air Conditioning', icon: 'Wind', color: 'cyan' },
  { id: 'window', name: 'Window View', icon: 'Sun', color: 'yellow' },
  { id: 'silent', name: 'Silent Zone', icon: 'VolumeX', color: 'purple' },
  { id: 'group', name: 'Group Study', icon: 'Users', color: 'orange' },
  { id: 'table-lamp', name: 'Table Lamp', icon: 'Lamp', color: 'amber' },
]

export const libraryZones = [
  { name: 'Silent Zone', color: 'purple', seats: ['A1', 'A2', 'A3', 'A4', 'A5'] },
  { name: 'Group Study Area', color: 'green', seats: ['B1', 'B2', 'B3', 'B4'] },
  { name: 'Premium Lounge', color: 'blue', seats: ['C1', 'C2', 'C3', 'C4'] },
  { name: 'General Area', color: 'gray', seats: ['D1', 'D2', 'D3', 'D4'] },
]