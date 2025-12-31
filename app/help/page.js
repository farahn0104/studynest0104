'use client'

import { useState } from 'react'
import { Search, HelpCircle, BookOpen, CreditCard, User, Clock, Phone, Mail, MessageSquare, FileText } from 'lucide-react'

export default function HelpPage() {
    const [searchQuery, setSearchQuery] = useState('')
    const [activeCategory, setActiveCategory] = useState('all')

    const categories = [
        { id: 'all', name: 'All Topics', icon: <HelpCircle className="w-5 h-5" /> },
        { id: 'booking', name: 'Booking Help', icon: <BookOpen className="w-5 h-5" /> },
        { id: 'payment', name: 'Payment Issues', icon: <CreditCard className="w-5 h-5" /> },
        { id: 'account', name: 'Account Help', icon: <User className="w-5 h-5" /> },
        { id: 'cancellation', name: 'Cancellation', icon: <Clock className="w-5 h-5" /> },
    ]

    const faqs = [
        {
            id: 1,
            category: 'booking',
            question: 'How do I book a seat?',
            answer: 'To book a seat: 1. Go to the layout page 2. Click on an available seat 3. Select your time slot 4. Proceed to payment 5. Get confirmation email.'
        },
        {
            id: 2,
            category: 'booking',
            question: 'Can I book multiple seats?',
            answer: 'Yes! You can book up to 4 seats in one booking session. Group booking discounts apply for 3+ seats.'
        },
        {
            id: 3,
            category: 'payment',
            question: 'What payment methods do you accept?',
            answer: 'We accept UPI, credit/debit cards, net banking, and digital wallets. All payments are secure and encrypted.'
        },
        {
            id: 4,
            category: 'payment',
            question: 'I was charged but didn\'t get a booking confirmation',
            answer: 'Please check your email spam folder first. If still not found, contact support with your payment reference number.'
        },
        {
            id: 5,
            category: 'account',
            question: 'How do I reset my password?',
            answer: 'Click "Forgot Password" on the login page. Enter your email/phone to receive reset instructions.'
        },
        {
            id: 6,
            category: 'account',
            question: 'Can I change my email address?',
            answer: 'Yes, go to Settings → Account → Update Email. You\'ll need to verify the new email.'
        },
        {
            id: 7,
            category: 'cancellation',
            question: 'What is your cancellation policy?',
            answer: 'Free cancellation up to 2 hours before booking. 50% refund within 2 hours. No refund for no-shows.'
        },
        {
            id: 8,
            category: 'cancellation',
            question: 'How long does refund take?',
            answer: 'Refunds are processed within 24 hours and reflect in your account in 5-7 business days.'
        },
    ]

    const contactOptions = [
        {
            icon: <Phone className="w-6 h-6" />,
            title: 'Phone Support',
            description: 'Call us for immediate assistance',
            details: '+91 98765 43210',
            timing: '9 AM - 9 PM, 7 days a week'
        },
        {
            icon: <Mail className="w-6 h-6" />,
            title: 'Email Support',
            description: 'Send us an email',
            details: 'support@studynest.com',
            timing: 'Response within 4 hours'
        },
        {
            icon: <MessageSquare className="w-6 h-6" />,
            title: 'Live Chat',
            description: 'Chat with our support team',
            details: 'Click the chat icon in bottom right',
            timing: '9 AM - 8 PM, Mon-Sat'
        },
    ]

    const filteredFaqs = faqs.filter(faq => {
        if (activeCategory === 'all') return true
        return faq.category === activeCategory
    }).filter(faq => {
        if (!searchQuery) return true
        return faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
            faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    })

    return (
        <div className="max-w-6xl mx-auto px-4 py-8 sm:py-12">
            {/* Header */}
            <div className="text-center mb-12">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
                    <HelpCircle className="w-8 h-8 text-blue-600" />
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">How can we help you?</h1>
                <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                    Find answers to common questions or contact our support team
                </p>
            </div>

            {/* Search */}
            <div className="max-w-2xl mx-auto mb-12">
                <div className="relative">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Search for help topics..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-3 justify-center mb-12">
                {categories.map(category => (
                    <button
                        key={category.id}
                        onClick={() => setActiveCategory(category.id)}
                        className={`flex items-center gap-2 px-4 py-3 rounded-xl border transition ${activeCategory === category.id ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-700 border-gray-300 hover:border-blue-300'}`}
                    >
                        {category.icon}
                        <span className="font-medium">{category.name}</span>
                    </button>
                ))}
            </div>

            {/* FAQs */}
            <div className="mb-16">
                <h2 className="text-2xl font-bold mb-8 text-center">Frequently Asked Questions</h2>

                {filteredFaqs.length === 0 ? (
                    <div className="text-center py-12">
                        <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-600">No questions found. Try a different search term.</p>
                    </div>
                ) : (
                    <div className="space-y-4 max-w-3xl mx-auto">
                        {filteredFaqs.map(faq => (
                            <div key={faq.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-blue-300 transition">
                                <div className="p-6">
                                    <h3 className="text-lg font-semibold mb-3 text-gray-900">{faq.question}</h3>
                                    <p className="text-gray-700">{faq.answer}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Contact Options */}
            <div className="mb-16">
                <h2 className="text-2xl font-bold mb-8 text-center">Still need help? Contact us</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {contactOptions.map((option, index) => (
                        <div key={index} className="bg-white p-6 rounded-xl border border-gray-200 text-center hover:shadow-lg transition">
                            <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mb-4">
                                {option.icon}
                            </div>
                            <h3 className="text-lg font-semibold mb-2">{option.title}</h3>
                            <p className="text-gray-600 mb-4">{option.description}</p>
                            <div className="space-y-2">
                                <p className="font-medium text-gray-900">{option.details}</p>
                                <p className="text-sm text-gray-500">{option.timing}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Popular Topics */}
            <div className="bg-gray-50 rounded-2xl p-8">
                <h2 className="text-2xl font-bold mb-6">Popular Help Topics</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[
                        'How to cancel a booking',
                        'Student discount eligibility',
                        'Extend booking duration',
                        'Lost and found items',
                        'Library rules and etiquette',
                        'Mobile app download',
                        'Group booking discounts',
                        'WiFi access in library',
                        'Printing services available',
                        'Food and drink policy',
                        'Parking facilities',
                        'Accessibility features'
                    ].map((topic, index) => (
                        <a
                            key={index}
                            href="#"
                            className="bg-white p-4 rounded-lg border hover:border-blue-400 hover:text-blue-600 transition"
                        >
                            {topic}
                        </a>
                    ))}
                </div>
            </div>

            {/* Bottom CTA */}
            <div className="mt-12 text-center">
                <p className="text-gray-600 mb-6">
                    Can't find what you're looking for?
                </p>
                <a
                    href="mailto:support@studynest.com"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
                >
                    <Mail className="w-5 h-5" />
                    Send us an email
                </a>
            </div>
        </div>
    )
}