'use client'

import { useState } from 'react'
import { 
  BarChart3, Users, CreditCard, Clock, 
  AlertCircle, CheckCircle, XCircle, Filter,
  Download, RefreshCw, Settings, Eye
} from 'lucide-react'

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [stats] = useState({
    totalSeats: 150,
    occupied: 45,
    available: 92,
    reserved: 13,
    todayRevenue: 12500,
    totalUsers: 342,
    activeBookings: 28,
  })

  const recentBookings = [
    { id: 'BK001', user: 'Rajesh K.', seat: 'A3', time: '9AM-12PM', amount: 180, status: 'active' },
    { id: 'BK002', user: 'Priya S.', seat: 'C1', time: 'Full Day', amount: 1440, status: 'active' },
    { id: 'BK003', user: 'Amit P.', seat: 'B2', time: '3PM-6PM', amount: 210, status: 'completed' },
    { id: 'BK004', user: 'Neha M.', seat: 'D1,D2', time: '12PM-3PM', amount: 240, status: 'cancelled' },
    { id: 'BK005', user: 'Guest', seat: 'A4', time: '6PM-9PM', amount: 165, status: 'pending' },
  ]

  const statusColors = {
    active: 'bg-green-100 text-green-800',
    completed: 'bg-blue-100 text-blue-800',
    cancelled: 'bg-red-100 text-red-800',
    pending: 'bg-yellow-100 text-yellow-800',
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-gray-600">Library Seat Booking Management</p>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-gray-100 rounded-full">
                <RefreshCw className="w-5 h-5" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-full">
                <Settings className="w-5 h-5" />
              </button>
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                A
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          {/* Stats Cards */}
          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500">Total Seats</p>
                <p className="text-3xl font-bold">{stats.totalSeats}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <BarChart3 className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div className="mt-4 flex text-sm">
              <span className="text-green-600">{stats.available} available</span>
              <span className="mx-2">•</span>
              <span className="text-red-600">{stats.occupied} occupied</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500">Today's Revenue</p>
                <p className="text-3xl font-bold">₹{stats.todayRevenue}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-lg">
                <CreditCard className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-2">+12% from yesterday</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500">Active Users</p>
                <p className="text-3xl font-bold">{stats.totalUsers}</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-lg">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-2">28 currently in library</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500">Active Bookings</p>
                <p className="text-3xl font-bold">{stats.activeBookings}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-lg">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-2">{stats.reserved} temporarily reserved</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Recent Bookings */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">Recent Bookings</h2>
                <div className="flex gap-2">
                  <button className="flex items-center gap-2 px-4 py-2 border rounded-lg">
                    <Filter className="w-4 h-4" />
                    Filter
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 border rounded-lg">
                    <Download className="w-4 h-4" />
                    Export
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3">Booking ID</th>
                      <th className="text-left py-3">User</th>
                      <th className="text-left py-3">Seat</th>
                      <th className="text-left py-3">Time Slot</th>
                      <th className="text-left py-3">Amount</th>
                      <th className="text-left py-3">Status</th>
                      <th className="text-left py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentBookings.map((booking) => (
                      <tr key={booking.id} className="border-b hover:bg-gray-50">
                        <td className="py-3 font-mono">{booking.id}</td>
                        <td className="py-3">{booking.user}</td>
                        <td className="py-3">{booking.seat}</td>
                        <td className="py-3">{booking.time}</td>
                        <td className="py-3 font-medium">₹{booking.amount}</td>
                        <td className="py-3">
                          <span className={`px-3 py-1 rounded-full text-sm ${statusColors[booking.status]}`}>
                            {booking.status}
                          </span>
                        </td>
                        <td className="py-3">
                          <button className="p-1 hover:bg-gray-100 rounded">
                            <Eye className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Seat Status Overview */}
            <div className="mt-6 bg-white rounded-xl shadow-sm border p-6">
              <h2 className="text-xl font-bold mb-6">Seat Status Overview</h2>
              <div className="grid grid-cols-4 gap-4">
                {[
                  { label: 'Available', count: 92, color: 'bg-green-500' },
                  { label: 'Occupied', count: 45, color: 'bg-red-500' },
                  { label: 'Reserved', count: 13, color: 'bg-yellow-500' },
                  { label: 'Maintenance', count: 0, color: 'bg-gray-500' },
                ].map((item, idx) => (
                  <div key={idx} className="text-center p-4 border rounded-xl">
                    <div className={`w-12 h-12 ${item.color} rounded-full mx-auto mb-3`}></div>
                    <p className="text-2xl font-bold">{item.count}</p>
                    <p className="text-gray-600">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Quick Actions */}
          <div>
            <div className="bg-white rounded-xl shadow-sm border p-6 mb-6">
              <h2 className="text-xl font-bold mb-6">Quick Actions</h2>
              <div className="space-y-3">
                <button className="w-full p-4 border rounded-xl text-left hover:bg-gray-50">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <div>
                      <p className="font-medium">Approve Pending</p>
                      <p className="text-sm text-gray-500">5 bookings waiting</p>
                    </div>
                  </div>
                </button>
                <button className="w-full p-4 border rounded-xl text-left hover:bg-gray-50">
                  <div className="flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-yellow-600" />
                    <div>
                      <p className="font-medium">View Alerts</p>
                      <p className="text-sm text-gray-500">3 issues detected</p>
                    </div>
                  </div>
                </button>
                <button className="w-full p-4 border rounded-xl text-left hover:bg-gray-50">
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="font-medium">Manage Users</p>
                      <p className="text-sm text-gray-500">342 registered users</p>
                    </div>
                  </div>
                </button>
                <button className="w-full p-4 border rounded-xl text-left hover:bg-gray-50">
                  <div className="flex items-center gap-3">
                    <XCircle className="w-5 h-5 text-red-600" />
                    <div>
                      <p className="font-medium">Close Library</p>
                      <p className="text-sm text-gray-500">Emergency closure</p>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {/* System Status */}
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h2 className="text-xl font-bold mb-6">System Status</h2>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1">
                    <span>Server Load</span>
                    <span>42%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: '42%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span>Database</span>
                    <span>Normal</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: '100%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span>Payment Gateway</span>
                    <span>Online</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: '100%' }}></div>
                  </div>
                </div>
                <div className="pt-4 border-t">
                  <p className="text-sm text-gray-500">Last Updated: Just now</p>
                  <button className="mt-2 w-full py-2 bg-gray-100 rounded-lg text-sm">
                    Refresh Status
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}