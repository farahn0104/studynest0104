'use client'

import { useState } from 'react'
import {
    User, Calendar, Clock, MapPin, Download,
    Clock as ClockIcon, BookOpen, Settings, LogOut
} from 'lucide-react'
import { formatDate, formatPrice } from '@/lib/utils'

export default function ProfilePage() {
    const [activeTab, setActiveTab] = useState('bookings')
    const [user, setUser] = useState({
        name: 'Farhan Ansari',
        email: 'mdfarhankic85@gmail.com',
        phone: '+91 77048 00104',
        membership: 'Premium',
        joinDate: '2024-01-15',
        totalBookings: 24,
        totalSpent: 12500,
    })

    const bookings = [
        {
            id: 'BK23051201',
            date: '2024-03-15',
            seats: ['A3', 'A4'],
            timeSlot: 'Morning (9AM-12PM)',
            amount: 320,
            status: 'completed',
            qrCode: true,
        },
        {
            id: 'BK23051202',
            date: '2024-03-16',
            seats: ['C1'],
            timeSlot: 'Full Day (9AM-9PM)',
            amount: 1440,
            status: 'active',
            qrCode: true,
        },
        {
            id: 'BK23051203',
            date: '2024-03-18',
            seats: ['B2'],
            timeSlot: 'Evening (3PM-6PM)',
            amount: 210,
            status: 'upcoming',
            qrCode: false,
        },
        {
            id: 'BK23051204',
            date: '2024-03-10',
            seats: ['D1', 'D2'],
            timeSlot: 'Afternoon (12PM-3PM)',
            amount: 240,
            status: 'cancelled',
            qrCode: false,
        },
    ]

    const downloadTicket = (bookingId) => {
        alert(`Downloading ticket for ${bookingId}`)
    }

    const statusColors = {
        completed: 'bg-green-100 text-green-800',
        active: 'bg-blue-100 text-blue-800',
        upcoming: 'bg-yellow-100 text-yellow-800',
        cancelled: 'bg-red-100 text-red-800',
    }

    return (
        <div className="max-w-6xl mx-auto">
            {/* Profile Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white mb-8">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                    <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center">
                        <User className="w-12 h-12 text-blue-600" />
                    </div>
                    <div className="flex-1 text-center md:text-left">
                        <h1 className="text-3xl font-bold mb-2">{user.name}</h1>
                        <p className="text-blue-100">{user.email}</p>
                        <div className="flex flex-wrap gap-4 mt-4">
                            <div className="bg-white bg-opacity-20 px-4 py-2 rounded-lg">
                                <p className="text-sm">Membership</p>
                                <p className="font-bold">{user.membership}</p>
                            </div>
                            <div className="bg-white bg-opacity-20 px-4 py-2 rounded-lg">
                                <p className="text-sm">Total Bookings</p>
                                <p className="font-bold">{user.totalBookings}</p>
                            </div>
                            <div className="bg-white bg-opacity-20 px-4 py-2 rounded-lg">
                                <p className="text-sm">Member Since</p>
                                <p className="font-bold">{new Date(user.joinDate).getFullYear()}</p>
                            </div>
                        </div>
                    </div>
                    <button className="px-6 py-3 bg-white text-blue-600 rounded-xl font-semibold hover:bg-gray-100">
                        <Settings className="w-5 h-5 inline mr-2" />
                        Edit Profile
                    </button>
                </div>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
                {/* Sidebar */}
                <div className="md:col-span-1">
                    <div className="bg-white rounded-xl shadow-md p-6">
                        <nav className="space-y-2">
                            <button
                                onClick={() => setActiveTab('bookings')}
                                className={`w-full text-left px-4 py-3 rounded-lg ${activeTab === 'bookings' ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'}`}
                            >
                                <BookOpen className="w-5 h-5 inline mr-3" />
                                My Bookings
                            </button>
                            <button
                                onClick={() => setActiveTab('history')}
                                className={`w-full text-left px-4 py-3 rounded-lg ${activeTab === 'history' ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'}`}
                            >
                                <ClockIcon className="w-5 h-5 inline mr-3" />
                                Booking History
                            </button>
                            <button
                                onClick={() => setActiveTab('favorites')}
                                className={`w-full text-left px-4 py-3 rounded-lg ${activeTab === 'favorites' ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'}`}
                            >
                                <MapPin className="w-5 h-5 inline mr-3" />
                                Favorite Seats
                            </button>
                            <button
                                onClick={() => setActiveTab('subscription')}
                                className={`w-full text-left px-4 py-3 rounded-lg ${activeTab === 'subscription' ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'}`}
                            >
                                <Calendar className="w-5 h-5 inline mr-3" />
                                Subscription
                            </button>
                            <div className="border-t pt-4 mt-4">
                                <button className="w-full text-left px-4 py-3 rounded-lg text-red-600 hover:bg-red-50">
                                    <LogOut className="w-5 h-5 inline mr-3" />
                                    Logout
                                </button>
                            </div>
                        </nav>

                        {/* Stats */}
                        <div className="mt-8 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl">
                            <h3 className="font-semibold mb-3">Your Stats</h3>
                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Hours Studied:</span>
                                    <span className="font-bold">142 hrs</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Favorite Zone:</span>
                                    <span className="font-bold">Silent Zone</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Total Spent:</span>
                                    <span className="font-bold">{formatPrice(user.totalSpent)}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="md:col-span-3">
                    {activeTab === 'bookings' && (
                        <div>
                            <h2 className="text-2xl font-bold mb-6">Current & Upcoming Bookings</h2>
                            <div className="space-y-4">
                                {bookings.map((booking) => (
                                    <div key={booking.id} className="bg-white rounded-xl shadow-md p-6">
                                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                            <div>
                                                <div className="flex items-center gap-4 mb-3">
                                                    <span className="font-mono font-bold text-lg">{booking.id}</span>
                                                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[booking.status]}`}>
                                                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                                                    </span>
                                                </div>
                                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                                    <div>
                                                        <p className="text-sm text-gray-500">Date</p>
                                                        <p className="font-medium">{formatDate(booking.date)}</p>
                                                    </div>
                                                    <div>
                                                        <p className="text-sm text-gray-500">Seats</p>
                                                        <p className="font-medium">{booking.seats.join(', ')}</p>
                                                    </div>
                                                    <div>
                                                        <p className="text-sm text-gray-500">Time Slot</p>
                                                        <p className="font-medium">{booking.timeSlot}</p>
                                                    </div>
                                                    <div>
                                                        <p className="text-sm text-gray-500">Amount</p>
                                                        <p className="font-medium">{formatPrice(booking.amount)}</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex gap-3">
                                                {booking.qrCode && (
                                                    <button
                                                        onClick={() => downloadTicket(booking.id)}
                                                        className="px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center gap-2"
                                                    >
                                                        <Download className="w-4 h-4" />
                                                        Ticket
                                                    </button>
                                                )}
                                                {booking.status === 'upcoming' && (
                                                    <button className="px-4 py-2 border border-red-600 text-red-600 rounded-lg">
                                                        Cancel
                                                    </button>
                                                )}
                                                {booking.status === 'active' && (
                                                    <button className="px-4 py-2 border border-green-600 text-green-600 rounded-lg">
                                                        Extend Time
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'history' && (
                        <div className="bg-white rounded-xl shadow-md p-6">
                            <h2 className="text-2xl font-bold mb-6">Booking History</h2>
                            <p className="text-gray-600">Your past bookings will appear here.</p>
                        </div>
                    )}

                    {activeTab === 'favorites' && (
                        <div className="bg-white rounded-xl shadow-md p-6">
                            <h2 className="text-2xl font-bold mb-6">Favorite Seats</h2>
                            <div className="grid grid-cols-4 gap-4">
                                {['A3', 'C1', 'B2', 'D1'].map((seat) => (
                                    <div key={seat} className="p-4 bg-blue-50 rounded-xl text-center">
                                        <div className="text-2xl font-bold">{seat}</div>
                                        <p className="text-sm text-gray-600">Silent Zone</p>
                                        <button className="mt-2 text-blue-600 text-sm">Book Now</button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'subscription' && (
                        <div className="bg-white rounded-xl shadow-md p-6">
                            <h2 className="text-2xl font-bold mb-6">Subscription Plans</h2>
                            <div className="grid md:grid-cols-3 gap-6">
                                <div className="border rounded-xl p-6 text-center">
                                    <h3 className="text-xl font-bold mb-2">Basic</h3>
                                    <p className="text-3xl font-bold mb-4">₹999<span className="text-sm text-gray-500">/month</span></p>
                                    <ul className="space-y-2 mb-6">
                                        <li>10 hours per week</li>
                                        <li>General zone only</li>
                                        <li>Standard amenities</li>
                                    </ul>
                                    <button className="w-full py-3 border-2 border-blue-600 text-blue-600 rounded-xl">
                                        Current Plan
                                    </button>
                                </div>
                                <div className="border-2 border-blue-600 rounded-xl p-6 text-center relative">
                                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm">
                                        RECOMMENDED
                                    </div>
                                    <h3 className="text-xl font-bold mb-2">Premium</h3>
                                    <p className="text-3xl font-bold mb-4">₹1999<span className="text-sm text-gray-500">/month</span></p>
                                    <ul className="space-y-2 mb-6">
                                        <li>Unlimited hours</li>
                                        <li>All zones access</li>
                                        <li>Premium amenities</li>
                                        <li>Priority booking</li>
                                    </ul>
                                    <button className="w-full py-3 bg-blue-600 text-white rounded-xl">
                                        Upgrade Plan
                                    </button>
                                </div>
                                <div className="border rounded-xl p-6 text-center">
                                    <h3 className="text-xl font-bold mb-2">Student</h3>
                                    <p className="text-3xl font-bold mb-4">₹499<span className="text-sm text-gray-500">/month</span></p>
                                    <ul className="space-y-2 mb-6">
                                        <li>5 hours per week</li>
                                        <li>Student ID required</li>
                                        <li>General zone only</li>
                                    </ul>
                                    <button className="w-full py-3 border-2 border-gray-300 text-gray-700 rounded-xl">
                                        Choose Plan
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}