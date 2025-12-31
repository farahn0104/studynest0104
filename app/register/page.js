'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
    User, Mail, Lock, Eye, EyeOff, Smartphone,
    ArrowLeft, CheckCircle, XCircle, Calendar
} from 'lucide-react'
import toast, { Toaster } from 'react-hot-toast'

export default function RegisterPage() {
    const router = useRouter()
    const [step, setStep] = useState(1)
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        dob: '',
        studentId: '',
        acceptTerms: false
    })
    const [showPassword, setShowPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [otpSent, setOtpSent] = useState(false)
    const [otp, setOtp] = useState(['', '', '', '', '', ''])

    const handleOtpChange = (value, index) => {
        const newOtp = [...otp]
        newOtp[index] = value
        setOtp(newOtp)

        // Auto-focus next input
        if (value && index < 5) {
            document.getElementById(`otp-${index + 1}`)?.focus()
        }
    }

    const handleSendOtp = () => {
        if (!formData.phone) {
            toast.error('Please enter phone number first')
            return
        }
        setOtpSent(true)
        toast.success('OTP sent to your phone!')
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsLoading(true)

        // Simulate API call
        setTimeout(() => {
            setIsLoading(false)
            toast.success('Registration successful!')
            setTimeout(() => router.push('/login'), 1500)
        }, 2000)
    }

    const steps = [
        { number: 1, title: 'Basic Info' },
        { number: 2, title: 'Contact Details' },
        { number: 3, title: 'Verification' }
    ]

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-blue-100 p-4">
            <Toaster position="top-right" />

            <div className="max-w-2xl w-full">
                {/* Back Button */}
                <Link href="/" className="inline-flex items-center text-gray-600 mb-8 hover:text-blue-600">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Home
                </Link>

                {/* Progress Steps */}
                <div className="flex justify-between mb-8 relative">
                    {steps.map((s, index) => (
                        <div key={s.number} className="flex flex-col items-center z-10">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${step >= s.number ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
                                {step > s.number ? <CheckCircle className="w-6 h-6" /> : s.number}
                            </div>
                            <span className="mt-2 text-sm font-medium">{s.title}</span>
                        </div>
                    ))}
                    <div className="absolute top-6 left-0 right-0 h-1 bg-gray-200 -translate-y-1/2">
                        <div
                            className="h-full bg-blue-600 transition-all duration-300"
                            style={{ width: `${((step - 1) / 2) * 100}%` }}
                        ></div>
                    </div>
                </div>

                {/* Register Card */}
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    <div className="text-center mb-8">
                        <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                            <User className="w-8 h-8 text-purple-600" />
                        </div>
                        <h1 className="text-3xl font-bold text-gray-900">Join StudyNest</h1>
                        <p className="text-gray-600 mt-2">Create your free account in minutes</p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        {/* Step 1: Basic Info */}
                        {step === 1 && (
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Full Name
                                    </label>
                                    <div className="relative">
                                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                        <input
                                            type="text"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="John Doe"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Date of Birth
                                        </label>
                                        <div className="relative">
                                            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                            <input
                                                type="date"
                                                value={formData.dob}
                                                onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                                                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Student ID (Optional)
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.studentId}
                                            onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="S12345678"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="flex items-center">
                                        <input
                                            type="checkbox"
                                            checked={formData.acceptTerms}
                                            onChange={(e) => setFormData({ ...formData, acceptTerms: e.target.checked })}
                                            className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                                            required
                                        />
                                        <span className="ml-2 text-sm text-gray-700">
                                            I agree to the{' '}
                                            <Link href="/terms" className="text-blue-600 hover:text-blue-800">
                                                Terms & Conditions
                                            </Link>{' '}
                                            and{' '}
                                            <Link href="/privacy" className="text-blue-600 hover:text-blue-800">
                                                Privacy Policy
                                            </Link>
                                        </span>
                                    </label>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setStep(2)}
                                    className="w-full py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition"
                                >
                                    Continue
                                </button>
                            </div>
                        )}

                        {/* Step 2: Contact Details */}
                        {step === 2 && (
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Email Address
                                    </label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                        <input
                                            type="email"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="student@example.com"
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Phone Number
                                    </label>
                                    <div className="relative">
                                        <Smartphone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                        <input
                                            type="tel"
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="+91 98765 43210"
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Password
                                    </label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            value={formData.password}
                                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                            className="w-full pl-12 pr-12 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="••••••••"
                                            required
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                                        >
                                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                        </button>
                                    </div>
                                    <div className="mt-2 space-y-1">
                                        <div className="flex items-center text-sm">
                                            {formData.password.length >= 8 ? (
                                                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                            ) : (
                                                <XCircle className="w-4 h-4 text-gray-300 mr-2" />
                                            )}
                                            <span className={formData.password.length >= 8 ? 'text-green-600' : 'text-gray-500'}>
                                                At least 8 characters
                                            </span>
                                        </div>
                                        <div className="flex items-center text-sm">
                                            {/[A-Z]/.test(formData.password) && /[a-z]/.test(formData.password) ? (
                                                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                            ) : (
                                                <XCircle className="w-4 h-4 text-gray-300 mr-2" />
                                            )}
                                            <span className={/[A-Z]/.test(formData.password) && /[a-z]/.test(formData.password) ? 'text-green-600' : 'text-gray-500'}>
                                                Upper & lowercase letters
                                            </span>
                                        </div>
                                        <div className="flex items-center text-sm">
                                            {/\d/.test(formData.password) ? (
                                                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                            ) : (
                                                <XCircle className="w-4 h-4 text-gray-300 mr-2" />
                                            )}
                                            <span className={/\d/.test(formData.password) ? 'text-green-600' : 'text-gray-500'}>
                                                At least one number
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Confirm Password
                                    </label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                        <input
                                            type="password"
                                            value={formData.confirmPassword}
                                            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="••••••••"
                                            required
                                        />
                                    </div>
                                    {formData.password && formData.confirmPassword && (
                                        <p className={`mt-2 text-sm ${formData.password === formData.confirmPassword ? 'text-green-600' : 'text-red-600'}`}>
                                            {formData.password === formData.confirmPassword ?
                                                '✓ Passwords match' :
                                                '✗ Passwords do not match'}
                                        </p>
                                    )}
                                </div>

                                <div className="flex gap-4">
                                    <button
                                        type="button"
                                        onClick={() => setStep(1)}
                                        className="flex-1 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition"
                                    >
                                        Back
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setStep(3)}
                                        className="flex-1 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
                                    >
                                        Continue
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Step 3: Verification */}
                        {step === 3 && (
                            <div className="space-y-6">
                                <div className="text-center">
                                    <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <Smartphone className="w-10 h-10 text-blue-600" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-2">Verify Your Phone</h3>
                                    <p className="text-gray-600">
                                        We've sent a 6-digit code to {formData.phone}
                                    </p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-4 text-center">
                                        Enter Verification Code
                                    </label>
                                    <div className="flex justify-center gap-3">
                                        {otp.map((digit, index) => (
                                            <input
                                                key={index}
                                                id={`otp-${index}`}
                                                type="text"
                                                maxLength="1"
                                                value={digit}
                                                onChange={(e) => handleOtpChange(e.target.value, index)}
                                                className="w-12 h-12 text-center text-2xl font-bold border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            />
                                        ))}
                                    </div>
                                </div>

                                <div className="text-center">
                                    <button
                                        type="button"
                                        onClick={handleSendOtp}
                                        className="text-blue-600 hover:text-blue-800"
                                    >
                                        {otpSent ? 'Resend code in 30s' : 'Send Code Again'}
                                    </button>
                                </div>

                                <div className="flex gap-4">
                                    <button
                                        type="button"
                                        onClick={() => setStep(2)}
                                        className="flex-1 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition"
                                    >
                                        Back
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={isLoading || otp.join('').length !== 6}
                                        className="flex-1 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition disabled:opacity-50"
                                    >
                                        {isLoading ? (
                                            <div className="flex items-center justify-center">
                                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                                                Creating Account...
                                            </div>
                                        ) : (
                                            'Complete Registration'
                                        )}
                                    </button>
                                </div>
                            </div>
                        )}
                    </form>

                    {/* Login Link */}
                    <div className="mt-8 pt-8 border-t text-center">
                        <p className="text-gray-600">
                            Already have an account?{' '}
                            <Link href="/login" className="text-blue-600 font-semibold hover:text-blue-800">
                                Sign in instead
                            </Link>
                        </p>
                    </div>

                    {/* Benefits */}
                    <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="p-4 bg-blue-50 rounded-xl">
                            <div className="text-blue-600 font-bold mb-1">Free Account</div>
                            <div className="text-sm text-blue-700">No subscription required</div>
                        </div>
                        <div className="p-4 bg-green-50 rounded-xl">
                            <div className="text-green-600 font-bold mb-1">Student Discount</div>
                            <div className="text-sm text-green-700">20% off for verified students</div>
                        </div>
                        <div className="p-4 bg-purple-50 rounded-xl">
                            <div className="text-purple-600 font-bold mb-1">Priority Support</div>
                            <div className="text-sm text-purple-700">Dedicated help for members</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}