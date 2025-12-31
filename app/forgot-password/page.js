'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Mail, Smartphone, CheckCircle } from 'lucide-react'
import toast, { Toaster } from 'react-hot-toast'

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [method, setMethod] = useState('email') // 'email' or 'phone'
    const [isSubmitted, setIsSubmitted] = useState(false)
    const [isLoading, setIsLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsLoading(true)

        // Simulate API call
        setTimeout(() => {
            setIsLoading(false)
            setIsSubmitted(true)
            toast.success(`Reset link sent to your ${method === 'email' ? 'email' : 'phone'}!`)
        }, 2000)
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-red-50 p-4">
            <Toaster position="top-right" />

            <div className="max-w-md w-full">
                <Link href="/login" className="inline-flex items-center text-gray-600 mb-8 hover:text-blue-600">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Login
                </Link>

                <div className="bg-white rounded-2xl shadow-xl p-8">
                    {!isSubmitted ? (
                        <>
                            <div className="text-center mb-8">
                                <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                    <Mail className="w-8 h-8 text-red-600" />
                                </div>
                                <h1 className="text-3xl font-bold text-gray-900">Reset Password</h1>
                                <p className="text-gray-600 mt-2">
                                    Enter your email or phone to receive reset instructions
                                </p>
                            </div>

                            {/* Method Selection */}
                            <div className="flex mb-6 bg-gray-100 p-1 rounded-xl">
                                <button
                                    onClick={() => setMethod('email')}
                                    className={`flex-1 py-3 rounded-lg text-center font-medium ${method === 'email' ? 'bg-white shadow' : ''}`}
                                >
                                    <Mail className="w-4 h-4 inline mr-2" />
                                    Email
                                </button>
                                <button
                                    onClick={() => setMethod('phone')}
                                    className={`flex-1 py-3 rounded-lg text-center font-medium ${method === 'phone' ? 'bg-white shadow' : ''}`}
                                >
                                    <Smartphone className="w-4 h-4 inline mr-2" />
                                    Phone
                                </button>
                            </div>

                            <form onSubmit={handleSubmit}>
                                {method === 'email' ? (
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Email Address
                                        </label>
                                        <div className="relative mb-6">
                                            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                            <input
                                                type="email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                placeholder="student@example.com"
                                                required
                                            />
                                        </div>
                                    </div>
                                ) : (
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Phone Number
                                        </label>
                                        <div className="relative mb-6">
                                            <Smartphone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                            <input
                                                type="tel"
                                                value={phone}
                                                onChange={(e) => setPhone(e.target.value)}
                                                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                placeholder="+91 98765 43210"
                                                required
                                            />
                                        </div>
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full py-4 bg-red-600 text-white font-semibold rounded-xl hover:bg-red-700 transition disabled:opacity-50"
                                >
                                    {isLoading ? 'Sending...' : 'Send Reset Instructions'}
                                </button>
                            </form>
                        </>
                    ) : (
                        <div className="text-center py-8">
                            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <CheckCircle className="w-10 h-10 text-green-600" />
                            </div>
                            <h2 className="text-2xl font-bold mb-4">Check Your {method === 'email' ? 'Email' : 'Phone'}</h2>
                            <p className="text-gray-600 mb-6">
                                We've sent password reset instructions to{' '}
                                <span className="font-semibold">{method === 'email' ? email : phone}</span>
                            </p>
                            <div className="space-y-4">
                                <Link href="/login">
                                    <button className="w-full py-3 bg-blue-600 text-white rounded-xl">
                                        Back to Login
                                    </button>
                                </Link>
                                <button
                                    onClick={() => setIsSubmitted(false)}
                                    className="w-full py-3 border-2 border-gray-300 text-gray-700 rounded-xl"
                                >
                                    Try Again
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Help Text */}
                    <div className="mt-8 p-4 bg-blue-50 rounded-xl">
                        <p className="text-sm text-blue-800">
                            <strong>Note:</strong> If you don't receive instructions within 5 minutes,
                            check your spam folder or contact support.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}