'use client'

import { useState } from 'react'
import {
    User, Bell, Shield, CreditCard, Moon, Globe,
    Trash2, Download, LogOut, Save, Eye, EyeOff,
    CheckCircle, XCircle
} from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function SettingsPage() {
    const router = useRouter()
    const [activeTab, setActiveTab] = useState('account')
    const [isLoading, setIsLoading] = useState(false)
    const [showPassword, setShowPassword] = useState(false)

    const [formData, setFormData] = useState({
        name: 'Rajesh Kumar',
        email: 'rajesh@example.com',
        phone: '+91 98765 43210',
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
        notifications: {
            email: true,
            sms: true,
            push: true,
            promotions: false
        },
        preferences: {
            theme: 'light',
            language: 'en',
            timezone: 'Asia/Kolkata'
        }
    })

    const tabs = [
        { id: 'account', label: 'Account', icon: <User className="w-5 h-5" /> },
        { id: 'security', label: 'Security', icon: <Shield className="w-5 h-5" /> },
        { id: 'notifications', label: 'Notifications', icon: <Bell className="w-5 h-5" /> },
        { id: 'preferences', label: 'Preferences', icon: <Moon className="w-5 h-5" /> },
        { id: 'billing', label: 'Billing', icon: <CreditCard className="w-5 h-5" /> },
    ]

    const handleSave = () => {
        setIsLoading(true)
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false)
            alert('Settings saved successfully!')
        }, 1000)
    }

    const handleDeleteAccount = () => {
        if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
            alert('Account deletion request submitted. We\'ll contact you within 24 hours.')
        }
    }

    const handleExportData = () => {
        alert('Data export started. You\'ll receive an email with download link.')
    }

    const handleLogout = () => {
        if (window.confirm('Are you sure you want to logout?')) {
            router.push('/login')
        }
    }

    const passwordStrength = formData.newPassword.length >= 8 &&
        /[A-Z]/.test(formData.newPassword) &&
        /[a-z]/.test(formData.newPassword) &&
        /\d/.test(formData.newPassword)

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Account Settings</h1>
                <p className="text-gray-600">Manage your account preferences and security settings</p>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Sidebar */}
                <div className="lg:w-1/4">
                    <div className="bg-white rounded-xl shadow-sm border p-4">
                        <div className="space-y-1">
                            {tabs.map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition ${activeTab === tab.id ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'}`}
                                >
                                    {tab.icon}
                                    <span className="font-medium">{tab.label}</span>
                                </button>
                            ))}
                        </div>

                        {/* Danger Zone */}
                        <div className="mt-8 pt-6 border-t">
                            <h3 className="text-sm font-semibold text-gray-500 mb-3">Danger Zone</h3>
                            <div className="space-y-2">
                                <button
                                    onClick={handleExportData}
                                    className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50"
                                >
                                    <Download className="w-5 h-5" />
                                    <span>Export Data</span>
                                </button>
                                <button
                                    onClick={handleDeleteAccount}
                                    className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50"
                                >
                                    <Trash2 className="w-5 h-5" />
                                    <span>Delete Account</span>
                                </button>
                                <button
                                    onClick={handleLogout}
                                    className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50"
                                >
                                    <LogOut className="w-5 h-5" />
                                    <span>Logout</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="lg:w-3/4">
                    <div className="bg-white rounded-xl shadow-sm border">
                        {/* Tab Content */}
                        <div className="p-6">
                            {/* Account Settings */}
                            {activeTab === 'account' && (
                                <div className="space-y-6">
                                    <div>
                                        <h2 className="text-xl font-bold mb-6">Profile Information</h2>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    Full Name
                                                </label>
                                                <input
                                                    type="text"
                                                    value={formData.name}
                                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    Email Address
                                                </label>
                                                <input
                                                    type="email"
                                                    value={formData.email}
                                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    Phone Number
                                                </label>
                                                <input
                                                    type="tel"
                                                    value={formData.phone}
                                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="p-4 bg-blue-50 rounded-lg">
                                        <h3 className="font-semibold text-blue-800 mb-2">Account Verification</h3>
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-sm text-blue-700">Email: Verified</p>
                                                <p className="text-sm text-blue-700">Phone: Verified</p>
                                            </div>
                                            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm">
                                                Verify Now
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Security Settings */}
                            {activeTab === 'security' && (
                                <div className="space-y-6">
                                    <h2 className="text-xl font-bold mb-6">Security Settings</h2>

                                    {/* Change Password */}
                                    <div className="space-y-4">
                                        <h3 className="text-lg font-semibold">Change Password</h3>
                                        <div className="space-y-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    Current Password
                                                </label>
                                                <div className="relative">
                                                    <input
                                                        type={showPassword ? "text" : "password"}
                                                        value={formData.currentPassword}
                                                        onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
                                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-12"
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => setShowPassword(!showPassword)}
                                                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                                                    >
                                                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                                    </button>
                                                </div>
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    New Password
                                                </label>
                                                <div className="relative">
                                                    <input
                                                        type={showPassword ? "text" : "password"}
                                                        value={formData.newPassword}
                                                        onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-12"
                                                    />
                                                </div>
                                                {formData.newPassword && (
                                                    <div className="mt-2 space-y-2">
                                                        <div className="flex items-center text-sm">
                                                            {formData.newPassword.length >= 8 ?
                                                                <CheckCircle className="w-4 h-4 text-green-500 mr-2" /> :
                                                                <XCircle className="w-4 h-4 text-gray-300 mr-2" />
                                                            }
                                                            <span className={formData.newPassword.length >= 8 ? 'text-green-600' : 'text-gray-500'}>
                                                                At least 8 characters
                                                            </span>
                                                        </div>
                                                        <div className="flex items-center text-sm">
                                                            {/[A-Z]/.test(formData.newPassword) && /[a-z]/.test(formData.newPassword) ?
                                                                <CheckCircle className="w-4 h-4 text-green-500 mr-2" /> :
                                                                <XCircle className="w-4 h-4 text-gray-300 mr-2" />
                                                            }
                                                            <span className={/[A-Z]/.test(formData.newPassword) && /[a-z]/.test(formData.newPassword) ? 'text-green-600' : 'text-gray-500'}>
                                                                Upper & lowercase letters
                                                            </span>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    Confirm New Password
                                                </label>
                                                <input
                                                    type={showPassword ? "text" : "password"}
                                                    value={formData.confirmPassword}
                                                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                />
                                                {formData.newPassword && formData.confirmPassword && (
                                                    <p className={`mt-2 text-sm ${formData.newPassword === formData.confirmPassword ? 'text-green-600' : 'text-red-600'}`}>
                                                        {formData.newPassword === formData.confirmPassword ?
                                                            '✓ Passwords match' :
                                                            '✗ Passwords do not match'}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Two-Factor Authentication */}
                                    <div className="pt-6 border-t">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <h3 className="text-lg font-semibold mb-1">Two-Factor Authentication</h3>
                                                <p className="text-sm text-gray-600">Add an extra layer of security to your account</p>
                                            </div>
                                            <label className="relative inline-flex items-center cursor-pointer">
                                                <input type="checkbox" className="sr-only peer" />
                                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                                            </label>
                                        </div>
                                    </div>

                                    {/* Active Sessions */}
                                    <div className="pt-6 border-t">
                                        <h3 className="text-lg font-semibold mb-4">Active Sessions</h3>
                                        <div className="space-y-3">
                                            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                                <div>
                                                    <p className="font-medium">Current Session</p>
                                                    <p className="text-sm text-gray-600">Chrome • Windows • Delhi, IN</p>
                                                </div>
                                                <button className="text-red-600 text-sm">Logout</button>
                                            </div>
                                            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                                <div>
                                                    <p className="font-medium">Mobile Session</p>
                                                    <p className="text-sm text-gray-600">Safari • iOS • Mumbai, IN</p>
                                                </div>
                                                <button className="text-red-600 text-sm">Logout</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Notifications Settings */}
                            {activeTab === 'notifications' && (
                                <div className="space-y-6">
                                    <h2 className="text-xl font-bold mb-6">Notification Preferences</h2>

                                    <div className="space-y-4">
                                        {Object.entries(formData.notifications).map(([key, value]) => (
                                            <div key={key} className="flex items-center justify-between p-4 border rounded-lg">
                                                <div>
                                                    <p className="font-medium capitalize">{key}</p>
                                                    <p className="text-sm text-gray-600">
                                                        {key === 'email' && 'Receive booking confirmations via email'}
                                                        {key === 'sms' && 'Get SMS alerts for booking reminders'}
                                                        {key === 'push' && 'Push notifications for seat availability'}
                                                        {key === 'promotions' && 'Special offers and discounts'}
                                                    </p>
                                                </div>
                                                <label className="relative inline-flex items-center cursor-pointer">
                                                    <input
                                                        type="checkbox"
                                                        checked={value}
                                                        onChange={(e) => setFormData({
                                                            ...formData,
                                                            notifications: { ...formData.notifications, [key]: e.target.checked }
                                                        })}
                                                        className="sr-only peer"
                                                    />
                                                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                                                </label>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Preferences Settings */}
                            {activeTab === 'preferences' && (
                                <div className="space-y-6">
                                    <h2 className="text-xl font-bold mb-6">Preferences</h2>

                                    <div className="space-y-6">
                                        <div>
                                            <h3 className="text-lg font-semibold mb-4">Appearance</h3>
                                            <div className="flex gap-4">
                                                {['light', 'dark', 'auto'].map(theme => (
                                                    <button
                                                        key={theme}
                                                        onClick={() => setFormData({
                                                            ...formData,
                                                            preferences: { ...formData.preferences, theme }
                                                        })}
                                                        className={`px-6 py-3 rounded-lg border capitalize ${formData.preferences.theme === theme ? 'border-blue-500 bg-blue-50 text-blue-600' : 'border-gray-300'}`}
                                                    >
                                                        {theme}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        <div>
                                            <h3 className="text-lg font-semibold mb-4">Language</h3>
                                            <select
                                                value={formData.preferences.language}
                                                onChange={(e) => setFormData({
                                                    ...formData,
                                                    preferences: { ...formData.preferences, language: e.target.value }
                                                })}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            >
                                                <option value="en">English</option>
                                                <option value="hi">Hindi</option>
                                                <option value="ta">Tamil</option>
                                                <option value="te">Telugu</option>
                                            </select>
                                        </div>

                                        <div>
                                            <h3 className="text-lg font-semibold mb-4">Time Zone</h3>
                                            <select
                                                value={formData.preferences.timezone}
                                                onChange={(e) => setFormData({
                                                    ...formData,
                                                    preferences: { ...formData.preferences, timezone: e.target.value }
                                                })}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            >
                                                <option value="Asia/Kolkata">India Standard Time (IST)</option>
                                                <option value="UTC">UTC</option>
                                                <option value="America/New_York">Eastern Time (ET)</option>
                                                <option value="Europe/London">London Time (GMT)</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Billing Settings */}
                            {activeTab === 'billing' && (
                                <div className="space-y-6">
                                    <h2 className="text-xl font-bold mb-6">Billing & Subscription</h2>

                                    <div className="space-y-6">
                                        {/* Current Plan */}
                                        <div className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl">
                                            <h3 className="text-lg font-semibold mb-4">Current Plan</h3>
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="text-2xl font-bold">Premium</p>
                                                    <p className="text-gray-600">₹1,999/month • Unlimited hours</p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-sm text-gray-600">Next billing: Apr 15, 2024</p>
                                                    <button className="mt-2 px-4 py-2 bg-white border border-gray-300 rounded-lg">
                                                        Change Plan
                                                    </button>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Payment Methods */}
                                        <div>
                                            <div className="flex items-center justify-between mb-4">
                                                <h3 className="text-lg font-semibold">Payment Methods</h3>
                                                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">
                                                    Add New
                                                </button>
                                            </div>
                                            <div className="space-y-3">
                                                <div className="flex items-center justify-between p-4 border rounded-lg">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-6 bg-blue-500 rounded"></div>
                                                        <div>
                                                            <p className="font-medium">Visa ending in 4242</p>
                                                            <p className="text-sm text-gray-600">Expires 12/2025</p>
                                                        </div>
                                                    </div>
                                                    <button className="text-red-600 text-sm">Remove</button>
                                                </div>
                                                <div className="flex items-center justify-between p-4 border rounded-lg">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-6 bg-green-500 rounded"></div>
                                                        <div>
                                                            <p className="font-medium">UPI: rajesh@oksbi</p>
                                                            <p className="text-sm text-gray-600">Primary method</p>
                                                        </div>
                                                    </div>
                                                    <button className="text-red-600 text-sm">Remove</button>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Billing History */}
                                        <div>
                                            <h3 className="text-lg font-semibold mb-4">Billing History</h3>
                                            <div className="overflow-x-auto">
                                                <table className="w-full">
                                                    <thead className="bg-gray-50">
                                                        <tr>
                                                            <th className="p-3 text-left">Date</th>
                                                            <th className="p-3 text-left">Description</th>
                                                            <th className="p-3 text-left">Amount</th>
                                                            <th className="p-3 text-left">Status</th>
                                                            <th className="p-3 text-left">Receipt</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        <tr className="border-b">
                                                            <td className="p-3">Mar 15, 2024</td>
                                                            <td className="p-3">Monthly Subscription</td>
                                                            <td className="p-3">₹1,999</td>
                                                            <td className="p-3">
                                                                <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-sm">Paid</span>
                                                            </td>
                                                            <td className="p-3">
                                                                <button className="text-blue-600 text-sm">Download</button>
                                                            </td>
                                                        </tr>
                                                        <tr className="border-b">
                                                            <td className="p-3">Feb 15, 2024</td>
                                                            <td className="p-3">Monthly Subscription</td>
                                                            <td className="p-3">₹1,999</td>
                                                            <td className="p-3">
                                                                <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-sm">Paid</span>
                                                            </td>
                                                            <td className="p-3">
                                                                <button className="text-blue-600 text-sm">Download</button>
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Save Button */}
                        <div className="border-t p-6">
                            <div className="flex justify-end">
                                <button
                                    onClick={handleSave}
                                    disabled={isLoading}
                                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50 flex items-center gap-2"
                                >
                                    {isLoading ? (
                                        <>
                                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                            Saving...
                                        </>
                                    ) : (
                                        <>
                                            <Save className="w-5 h-5" />
                                            Save Changes
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}