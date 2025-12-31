'use client'

import { useState } from 'react'
import { 
  Search, HelpCircle, CreditCard, User, 
  MapPin, Clock, Smartphone, Shield,
  ChevronDown, ChevronUp, BookOpen, Users,
  AlertCircle, CheckCircle, Wifi, Zap,
  BatteryCharging, Settings 
} from 'lucide-react'
import Link from 'next/link'

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState('general')
  const [expandedFaq, setExpandedFaq] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  const categories = [
    { id: 'general', name: 'General', icon: <HelpCircle className="w-4 h-4" />, count: 5 },
    { id: 'booking', name: 'Booking', icon: <BookOpen className="w-4 h-4" />, count: 6 },
    { id: 'payment', name: 'Payment', icon: <CreditCard className="w-4 h-4" />, count: 4 },
    { id: 'account', name: 'Account', icon: <User className="w-4 h-4" />, count: 5 },
    { id: 'locations', name: 'Locations', icon: <MapPin className="w-4 h-4" />, count: 3 },
    { id: 'technical', name: 'Technical', icon: <Smartphone className="w-4 h-4" />, count: 4 },
    { id: 'safety', name: 'Safety', icon: <Shield className="w-4 h-4" />, count: 3 },
  ]

  const allFAQs = {
    general: [
      {
        id: 1,
        question: 'What is StudyNest?',
        answer: 'StudyNest is a platform that allows students to book library seats online with real-time availability tracking. We partner with libraries across India to provide convenient, affordable study spaces.'
      },
      {
        id: 2,
        question: 'Is StudyNest free to use?',
        answer: 'Yes, creating an account and browsing seats is completely free. You only pay when you book a seat. We offer transparent pricing starting from ₹50 per hour.'
      },
      {
        id: 3,
        question: 'Which cities do you operate in?',
        answer: 'We currently operate in 10 cities: Mumbai, Delhi, Bangalore, Pune, Hyderabad, Chennai, Kolkata, Ahmedabad, Jaipur, and Chandigarh. We\'re expanding to more cities soon!'
      },
      {
        id: 4,
        question: 'What are your operating hours?',
        answer: 'Most partner libraries are open from 8:00 AM to 10:00 PM, 7 days a week. Specific hours may vary by location - check individual library details before booking.'
      },
      {
        id: 5,
        question: 'Do I need to be a student to use StudyNest?',
        answer: 'No! While we primarily serve students, anyone looking for a quiet place to study or work is welcome to use our platform.'
      }
    ],
    booking: [
      {
        id: 6,
        question: 'How do I book a seat?',
        answer: '1. Browse available seats on the layout page. 2. Click on an available seat. 3. Select your time slot. 4. Proceed to payment. 5. Show your booking QR at the library.'
      },
      {
        id: 7,
        question: 'Can I cancel my booking?',
        answer: 'Yes, you can cancel bookings up to 1 hour before your scheduled time for a full refund. Cancellations within 1 hour may incur a 50% cancellation fee.'
      },
      {
        id: 8,
        question: 'What if I\'m late for my booking?',
        answer: 'Your seat will be held for 15 minutes past your booked time. After that, it may be released to other users and your booking may be marked as a no-show.'
      },
      {
        id: 9,
        question: 'Can I extend my booking time?',
        answer: 'Yes! If your seat is available for extended time, you can extend your booking directly from your profile or ask at the library front desk.'
      },
      {
        id: 10,
        question: 'How many seats can I book at once?',
        answer: 'You can book up to 4 seats at once for group study. For larger groups, please contact our support team for special arrangements.'
      },
      {
        id: 11,
        question: 'What happens if the library is closed?',
        answer: 'In case of unexpected library closure, you will receive a full refund and we\'ll notify you immediately via email and SMS.'
      }
    ],
    payment: [
      {
        id: 12,
        question: 'What payment methods do you accept?',
        answer: 'We accept all major payment methods: Credit/Debit Cards, UPI (GPay, PhonePe, Paytm), Net Banking, and Digital Wallets.'
      },
      {
        id: 13,
        question: 'Is my payment information secure?',
        answer: 'Yes! We use 256-bit SSL encryption and are PCI-DSS compliant. We never store your full card details on our servers.'
      },
      {
        id: 14,
        question: 'When will I receive my refund?',
        answer: 'Refunds are processed within 5-7 business days and will be credited to your original payment method.'
      },
      {
        id: 15,
        question: 'Are there any hidden fees?',
        answer: 'No hidden fees! The price shown during booking is the final amount you pay. All taxes are included in the displayed price.'
      }
    ],
    account: [
      {
        id: 16,
        question: 'How do I create an account?',
        answer: 'Click "Sign Up" on the homepage, enter your email/phone, verify with OTP, and complete your profile. It takes less than 2 minutes!'
      },
      {
        id: 17,
        question: 'I forgot my password. What should I do?',
        answer: 'Click "Forgot Password" on the login page, enter your email, and follow the reset instructions sent to your inbox.'
      },
      {
        id: 18,
        question: 'Can I update my profile information?',
        answer: 'Yes, you can update your name, phone, and other details from the Profile page at any time.'
      },
      {
        id: 19,
        question: 'How do I delete my account?',
        answer: 'Contact our support team from your registered email, and we\'ll process your account deletion request within 48 hours.'
      },
      {
        id: 20,
        question: 'Is my personal data safe?',
        answer: 'We follow strict data protection policies in compliance with Indian data protection laws. Read our Privacy Policy for details.'
      }
    ],
    locations: [
      {
        id: 21,
        question: 'How do I find libraries near me?',
        answer: 'Use our search feature with your location or browse the layout page to see all available libraries in your city.'
      },
      {
        id: 22,
        question: 'Are all libraries the same?',
        answer: 'No, each library has different amenities, seating arrangements, and pricing. Check individual library details before booking.'
      },
      {
        id: 23,
        question: 'Can I suggest a new library location?',
        answer: 'Yes! Contact us with details about the library, and our team will explore partnership opportunities.'
      }
    ],
    technical: [
      {
        id: 24,
        question: 'Is there a mobile app?',
        answer: 'Yes, we have mobile apps for both iOS and Android. You can download them from the App Store and Google Play Store.'
      },
      {
        id: 25,
        question: 'The website is not loading properly. What should I do?',
        answer: 'Try clearing your browser cache and cookies. If the issue persists, contact our technical support team.'
      },
      {
        id: 26,
        question: 'How do I update the app?',
        answer: 'You can update the app through the respective app store. We recommend keeping the app updated for the best experience.'
      },
      {
        id: 27,
        question: 'How do I report a bug?',
        answer: 'You can report bugs by contacting our technical support team. Please provide as much detail as possible.'
      }
    ],
    safety: [
      {
        id: 28,
        question: 'Is my data secure with StudyNest?',
        answer: 'Yes, we use industry-standard encryption and follow strict data protection protocols to keep your information safe.'
      },
      {
        id: 29,
        question: 'Are the libraries safe?',
        answer: 'All our partner libraries have security measures in place, including CCTV surveillance and security personnel.'
      },
      {
        id: 30,
        question: 'What safety measures are in place?',
        answer: 'We verify all users, libraries have emergency exits, fire safety equipment, and 24/7 security monitoring.'
      }
    ]
  }

  const filteredFAQs = allFAQs[activeCategory]?.filter(faq =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  ) || []

  const handleCategoryClick = (categoryId) => {
    setActiveCategory(categoryId)
    setExpandedFaq(null)
  }

  const handlePopularTopicClick = (topic) => {
    setActiveCategory(topic)
    setExpandedFaq(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const popularTopics = [
    { id: 'booking', name: 'Booking Process', icon: <BookOpen className="w-5 h-5" />, color: 'blue' },
    { id: 'payment', name: 'Payments & Refunds', icon: <CreditCard className="w-5 h-5" />, color: 'green' },
    { id: 'technical', name: 'Technical Issues', icon: <Settings className="w-5 h-5" />, color: 'purple' },
    { id: 'safety', name: 'Safety & Security', icon: <Shield className="w-5 h-5" />, color: 'red' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl sm:text-4xl font-bold mb-4">Frequently Asked Questions</h1>
            <p className="text-lg text-blue-100 mb-8">
              Find quick answers to common questions about StudyNest
            </p>

            {/* Search */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search for questions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl text-gray-900 focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <p className="text-sm text-blue-200 mt-2">
                {searchQuery ? `Found ${filteredFAQs.length} results` : 'Type to search FAQs'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Categories Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="bg-white rounded-xl shadow-md p-6 mb-6">
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                  <HelpCircle className="w-5 h-5" />
                  Categories
                </h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => handleCategoryClick(category.id)}
                      className={`w-full text-left px-4 py-3 rounded-lg flex items-center justify-between ${activeCategory === category.id ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-1.5 rounded-lg ${activeCategory === category.id ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'}`}>
                          {category.icon}
                        </div>
                        <span className="font-medium">{category.name}</span>
                      </div>
                      <span className="text-xs bg-gray-100 px-2 py-1 rounded-full">
                        {category.count}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Help */}
              <div className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-200">
                <h4 className="font-bold mb-3 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-green-600" />
                  Quick Help
                </h4>
                <p className="text-sm text-gray-700 mb-4">
                  Can't find your answer? Our support team is ready to help.
                </p>
                <div className="space-y-3">
                  <Link href="/contact" className="block w-full py-2 bg-green-600 text-white text-center rounded-lg hover:bg-green-700">
                    Contact Support
                  </Link>
                  <a href="tel:+919876543210" className="block w-full py-2 border border-green-600 text-green-600 text-center rounded-lg hover:bg-green-50">
                    Call Now
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                  <h2 className="text-2xl font-bold mb-2">
                    {categories.find(c => c.id === activeCategory)?.name} FAQs
                  </h2>
                  <p className="text-gray-600">
                    {searchQuery ? 'Search results' : 'Common questions about ' + categories.find(c => c.id === activeCategory)?.name.toLowerCase()}
                  </p>
                </div>
                <div className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                  {filteredFAQs.length} questions
                </div>
              </div>

              {filteredFAQs.length > 0 ? (
                <div className="space-y-4">
                  {filteredFAQs.map((faq) => (
                    <div key={faq.id} className="border rounded-xl overflow-hidden hover:border-blue-300 transition">
                      <button
                        onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
                        className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50"
                      >
                        <div className="flex items-start gap-4">
                          <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 flex-shrink-0 mt-0.5">
                            <HelpCircle className="w-3 h-3" />
                          </div>
                          <span className="font-semibold text-left">{faq.question}</span>
                        </div>
                        {expandedFaq === faq.id ? (
                          <ChevronUp className="w-5 h-5 text-gray-400 flex-shrink-0" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                        )}
                      </button>
                      {expandedFaq === faq.id && (
                        <div className="px-6 pb-4 pt-2 border-t">
                          <div className="flex items-start gap-4">
                            <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-green-600 flex-shrink-0">
                              <CheckCircle className="w-3 h-3" />
                            </div>
                            <div className="flex-1">
                              <p className="text-gray-700">{faq.answer}</p>
                              {faq.id === 6 && (
                                <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                                  <p className="text-sm font-medium text-blue-800 mb-2">Quick Tips:</p>
                                  <ul className="text-sm text-blue-700 space-y-1">
                                    <li>• Book during off-peak hours for better availability</li>
                                    <li>• Check amenities before booking</li>
                                    <li>• Arrive 5 minutes before your slot</li>
                                  </ul>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <HelpCircle className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">No matching questions found</h3>
                  <p className="text-gray-600 mb-6">Try a different search term or browse categories</p>
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
                  >
                    Clear Search
                  </button>
                </div>
              )}

              {/* Still have questions */}
              <div className="mt-12 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                  <div>
                    <h3 className="text-xl font-bold mb-2">Still have questions?</h3>
                    <p className="text-gray-700">Can't find the answer you're looking for? Our support team is here to help.</p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Link href="/contact" className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 text-center">
                      Contact Support
                    </Link>
                    <a href="mailto:support@studynest.com" className="px-6 py-3 border border-blue-600 text-blue-600 rounded-xl hover:bg-blue-50 text-center">
                      Email Us
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Popular Topics */}
            <div className="mt-8">
              <h3 className="text-xl font-bold mb-6">Popular Topics</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {popularTopics.map((topic) => (
                  <button
                    key={topic.id}
                    onClick={() => handlePopularTopicClick(topic.id)}
                    className="p-4 bg-white rounded-xl border hover:border-blue-500 hover:shadow-sm text-left transition"
                  >
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${topic.color === 'blue' ? 'bg-blue-100 text-blue-600' : topic.color === 'green' ? 'bg-green-100 text-green-600' : topic.color === 'purple' ? 'bg-purple-100 text-purple-600' : 'bg-red-100 text-red-600'}`}>
                      {topic.icon}
                    </div>
                    <div className="font-semibold mb-2">{topic.name}</div>
                    <p className="text-sm text-gray-600">
                      {topic.id === 'booking' && 'Learn how to book, cancel, and modify reservations'}
                      {topic.id === 'payment' && 'Information about pricing, payments, and refunds'}
                      {topic.id === 'technical' && 'Troubleshooting and technical support'}
                      {topic.id === 'safety' && 'Our commitment to your safety and data protection'}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}